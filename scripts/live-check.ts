/**
 * Applies every template to a real NPC in a running PF2e or SF2e world and reads back what the system
 * made of it: traits, immunities, weaknesses, resistances, Hit Points, senses, Speeds and void healing.
 * Then removes each one and checks the NPC is back as it was. Rule elements that fail validation only
 * log a warning, so the console is watched too.
 *
 * Needs a Foundry v14 world at FOUNDRY_URL with this module installed and active. Creates an NPC:
 * never point it at a real game.
 */
import { chromium, type Page } from 'playwright';
import { summarizeLiveCheck, type LiveCheckResult } from '../src/live-check-result.ts';

const URL = process.env['FOUNDRY_URL'] ?? 'http://localhost:30077';
const PASSWORD = process.env['FOUNDRY_PASSWORD'] ?? '';
const GM = process.env['FOUNDRY_GM'] ?? 'Gamemaster';
const SLOW = { timeout: 600_000, polling: 1000 };

const results: LiveCheckResult[] = [];
const check = (name: string, ok: boolean, detail = '') => {
  results.push([name, ok]);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

const ruleWarnings: string[] = [];

/**
 * Signs in and waits for the world. The join form can redraw while it is being filled, when someone
 * else connects, and that empties the user picker: an empty pick is tried again. Any other refusal
 * fails at once with Foundry's own message, rather than after the long wait.
 */
async function signIn(page: Page, name: string): Promise<void> {
  const refused = 'must select a user|invalid password|does not exist';
  const notices = () => page.evaluate(() => String((globalThis as any).document.querySelector('#notifications')?.textContent ?? ''));
  const picker = page.locator('select[name=userId]');
  for (let attempt = 1; ; attempt++) {
    if (await picker.count()) await picker.selectOption({ label: name });
    else await page.fill('input[name=username]', name);
    if (PASSWORD) await page.fill('input[name=password]', PASSWORD);
    await page.click('button[name=join]', { noWaitAfter: true });
    await page.waitForFunction(
      (re) => {
        const g = globalThis as any;
        return g.game?.ready === true || new RegExp(re, 'i').test(g.document.querySelector('#notifications')?.textContent ?? '');
      },
      refused,
      SLOW,
    );
    if (await page.evaluate(() => (globalThis as any).game?.ready === true)) return;
    const said = await notices();
    if (!/must select a user/i.test(said) || attempt === 3) throw new Error(`Foundry refused the sign-in for ${name}: ${said.trim().slice(0, 200)}`);
    await page.evaluate(() => (globalThis as any).document.querySelectorAll('#notifications li').forEach((n: any) => n.remove()));
  }
}

async function join(): Promise<Page> {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 } });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('core.noCanvas', 'true');
    } catch {
      /* ignore */
    }
  });
  ctx.setDefaultTimeout(600_000);
  const page = await ctx.newPage();
  page.on('console', (m) => {
    const text = m.text();
    if (m.type() === 'error' || m.type() === 'warning') console.log(`[${m.type()}] ${text.slice(0, 300)}`);
    if (/rule ?element|RuleElement|PF2e System \|/i.test(text)) ruleWarnings.push(text.slice(0, 300));
  });
  page.on('pageerror', (e) => console.log(`[page error] ${String(e).slice(0, 300)}`));
  // A query string: the COO server sends a bare /join to its own portal; Foundry ignores the query.
  await page.goto(`${URL}/join?live-check`, { waitUntil: 'domcontentloaded', timeout: 600_000 });
  await page.waitForSelector('select[name=userId], input[name=username]', { timeout: 300_000 });
  await signIn(page, GM);
  // A fresh world has the module installed but off: switch it on and reload once.
  const enabled = await page.evaluate(async () => {
    const g = globalThis as any;
    if (g.game.modules.get('creature-template-applier')?.active) return true;
    const config = g.game.settings.get('core', 'moduleConfiguration');
    await g.game.settings.set('core', 'moduleConfiguration', { ...config, 'creature-template-applier': true });
    return false;
  });
  if (!enabled) {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => (globalThis as any).game?.ready === true, null, SLOW);
  }
  return page;
}

interface Snapshot {
  traits: string[];
  immunities: string[];
  weaknesses: Record<string, number>;
  resistances: Record<string, { value: number; exceptions: string[] }>;
  hpMax: number;
  saves: number[];
  voidHealing: boolean;
  senses: string[];
  speeds: Record<string, number>;
  languages: string[];
  items: string[];
  slowed: boolean;
  size: string;
  level: number;
  ac: number;
  perception: number;
  rarity: string;
  skills: Record<string, number>;
  /** Traits and languages the system does not know, which would mean a wrong slug. */
  unknown: string[];
}

const snapshot = (page: Page, id: string): Promise<Snapshot> =>
  page.evaluate((actorId) => {
    const g = globalThis as any;
    const a = g.game.actors.get(actorId);
    const attr = a.system.attributes;
    const speeds: Record<string, number> = {};
    for (const [k, v] of Object.entries(a.system.movement?.speeds ?? {}) as [string, any][]) if (v?.value) speeds[k] = v.value;
    return {
      traits: [...a.system.traits.value].sort(),
      immunities: attr.immunities.map((i: any) => i.type).sort(),
      weaknesses: Object.fromEntries(attr.weaknesses.map((w: any) => [w.type, w.value])),
      resistances: Object.fromEntries(attr.resistances.map((r: any) => [r.type, { value: r.value, exceptions: [...(r.exceptions ?? [])].map(String) }])),
      hpMax: attr.hp.max,
      saves: ['fortitude', 'reflex', 'will'].map((s) => a.saves[s].mod),
      voidHealing: !!a.hitPoints?.negativeHealing,
      senses: (a.perception?.senses ?? a.system.perception?.senses ?? []).map((s: any) => s.type),
      speeds,
      languages: [...(a.system.details.languages?.value ?? [])],
      items: a.items.map((i: any) => i.name).sort(),
      slowed: !!a.hasCondition?.('slowed'),
      size: a.size,
      level: a.level,
      ac: attr.ac.value,
      perception: a.perception?.mod,
      rarity: a.rarity,
      skills: Object.fromEntries(['acrobatics', 'athletics', 'deception', 'diplomacy', 'society', 'stealth'].map((s) => [s, a.skills[s]?.mod])),
      unknown: [
        ...[...a.system.traits.value].filter((t: string) => !(t in g.CONFIG.PF2E.creatureTraits)),
        ...[...(a.system.details.languages?.value ?? [])].filter((l: string) => !(l in g.CONFIG.PF2E.languages)),
      ],
    };
  }, id);

const page = await join();
const system = await page.evaluate(() => (globalThis as any).game.system.id);
const active = await page.evaluate(() => !!(globalThis as any).game.modules.get('creature-template-applier')?.active);
check('system is pf2e or sf2e and the module is active', ['pf2e', 'sf2e'].includes(system) && active, system);

const actorId: string = await page.evaluate(async () => {
  const g = globalThis as any;
  const old = g.game.actors.getName('Template Dummy');
  if (old) await old.delete();
  const a = await g.Actor.create({ name: 'Template Dummy', type: 'npc' });
  await a.update({
    'system.details.level.value': 4,
    'system.attributes.hp.max': 60,
    'system.attributes.hp.value': 60,
    'system.movement.speeds.land.value': 25,
    'system.details.languages.value': ['common'],
    'system.traits.value': ['human', 'humanoid'],
  });
  return a.id;
});
const base = await snapshot(page, actorId);
check('the dummy is level 4 with 60 HP and a 25-foot Speed', base.hpMax === 60 && base.speeds['land'] === 25, JSON.stringify({ hp: base.hpMax, speeds: base.speeds }));

const button = await page.evaluate(async (id) => {
  const g = globalThis as any;
  const sheet = g.game.actors.get(id).sheet;
  await sheet.render(true);
  for (let i = 0; i < 50 && !sheet.element?.[0]; i++) await new Promise((r) => setTimeout(r, 100));
  const found = !!sheet.element?.[0]?.querySelector('.creature-templates');
  await sheet.close();
  return found;
}, actorId);
check('the NPC sheet has a Templates button', button);

const apply = (id: string, choices: Record<string, unknown> = {}) =>
  page.evaluate(
    async ([actor, t, c]) => {
      const g = globalThis as any;
      return g.game.modules.get('creature-template-applier').api.apply(g.game.actors.get(actor), t, c);
    },
    [actorId, id, choices] as const,
  );
const remove = (id: string) =>
  page.evaluate(
    async ([actor, t]) => {
      const g = globalThis as any;
      return g.game.modules.get('creature-template-applier').api.remove(g.game.actors.get(actor), t);
    },
    [actorId, id] as const,
  );

const has = (list: string[], ...want: string[]) => want.every((w) => list.includes(w));
const UNDEAD_IMMUNE = ['death-effects', 'disease', 'paralyzed', 'poison', 'unconscious'];

type Expect = (s: Snapshot) => [string, boolean, string?][];
/** Starfinder has none of these, so there the template must leave them out. */
const NOT_IN_SF2E = ['amurrun', 'iruxi', 'kholo', 'sakvroth', 'tengu', 'tripkee'];
const speaks = (s: Snapshot, slug: string) => s.languages.includes(slug) === !(system === 'sf2e' && NOT_IN_SF2E.includes(slug));

const CASES: [string, Record<string, unknown>, Expect][] = [
  ['undead', { mindless: true }, (s) => [
    ['traits undead + mindless', has(s.traits, 'undead', 'mindless')],
    ['immune incl. mental', has(s.immunities, ...UNDEAD_IMMUNE, 'mental'), s.immunities.join()],
    ['void healing', s.voidHealing],
    ['no Necril when mindless', !s.languages.includes('necril')],
  ]],
  ['ghost', {}, (s) => [
    ['traits ghost, spirit, undead', has(s.traits, 'ghost', 'spirit', 'undead')],
    ['precision immunity', has(s.immunities, 'precision')],
    ['weak 5 to force, ghost touch, vitality', s.weaknesses['force'] === 5 && s.weaknesses['ghost-touch'] === 5 && s.weaknesses['vitality'] === 5, JSON.stringify(s.weaknesses)],
    ['fly Speed 25', s.speeds['fly'] === 25, JSON.stringify(s.speeds)],
    ['darkvision', s.senses.includes('darkvision'), s.senses.join()],
    ['Necril', s.languages.includes('necril'), s.languages.join()],
    ['Ghostly Passage added', s.items.includes('Ghostly Passage')],
  ]],
  ['ghoul', {}, (s) => [
    ['saves 1 lower', s.saves.every((v, i) => v === base.saves[i]! - 1), `${base.saves} -> ${s.saves}`],
    ['two abilities', has(s.items, 'Paralysis', 'Swift Leap')],
  ]],
  ['mummy', {}, (s) => [['weak 5 to fire', s.weaknesses['fire'] === 5, JSON.stringify(s.weaknesses)], ['Lesser Despair', s.items.includes('Lesser Despair')]]],
  ['shadow', {}, (s) => [['weak 5 to vitality', s.weaknesses['vitality'] === 5], ['fly Speed 25', s.speeds['fly'] === 25]]],
  ['skeleton', {}, (s) => [
    ['HP 60 -> 50', s.hpMax === 50, String(s.hpMax)],
    ['resist 3 cold, electricity, fire, piercing, slashing', ['cold', 'electricity', 'fire', 'piercing', 'slashing'].every((t) => s.resistances[t]?.value === 3), JSON.stringify(s.resistances)],
    ['not mindless by default', !s.traits.includes('mindless')],
  ]],
  ['vampire', { bypass: 'cold-iron' }, (s) => [
    ['HP 60 -> 50', s.hpMax === 50, String(s.hpMax)],
    ['resist physical 3 except cold iron', s.resistances['physical']?.value === 3 && s.resistances['physical'].exceptions.includes('cold-iron'), JSON.stringify(s.resistances)],
    ['sleep immunity', has(s.immunities, 'sleep')],
    ['Feed', s.items.includes('Feed')],
  ]],
  ['wight', {}, (s) => [['traits wight', has(s.traits, 'wight', 'undead')], ['Drain Life', s.items.includes('Drain Life')]]],
  ['air', {}, (s) => [['trait air', has(s.traits, 'air')], ['Sussuran', s.languages.includes('sussuran'), s.languages.join()], ['no fly Speed below 8th', !s.speeds['fly']]]],
  ['earth', {}, (s) => [['tremorsense', s.senses.includes('tremorsense'), s.senses.join()], ['burrow 20', s.speeds['burrow'] === 20, JSON.stringify(s.speeds)], ['Petran', s.languages.includes('petran')]]],
  ['fire', {}, (s) => [['fire immunity', has(s.immunities, 'fire')], ['Pyric', s.languages.includes('pyric')]]],
  ['metal', {}, (s) => [['HP 60 -> 50', s.hpMax === 50, String(s.hpMax)], ['resist electricity 5', s.resistances['electricity']?.value === 5, JSON.stringify(s.resistances)]]],
  ['water', {}, (s) => [
    ['traits water + amphibious', has(s.traits, 'water', 'amphibious')],
    ['HP 60 -> 50', s.hpMax === 50, String(s.hpMax)],
    ['resist fire 5', s.resistances['fire']?.value === 5, JSON.stringify(s.resistances)],
    ['swim 25', s.speeds['swim'] === 25, JSON.stringify(s.speeds)],
  ]],
  ['wood', { plant: true }, (s) => [
    ['traits wood + plant', has(s.traits, 'wood', 'plant')],
    ['HP 60 -> 80', s.hpMax === 80, String(s.hpMax)],
    ['weak 5 to fire and axes', s.weaknesses['fire'] === 5 && s.weaknesses['axe-vulnerability'] === 5, JSON.stringify(s.weaknesses)],
  ]],
  ['athamaru', {}, (s) => [['traits athamaru + amphibious, no human', has(s.traits, 'athamaru', 'amphibious') && !has(s.traits, 'human'), s.traits.join()], ['swim 25', s.speeds['swim'] === 25, JSON.stringify(s.speeds)]]],
  ['catfolk', {}, (s) => [['Amurrun', speaks(s, 'amurrun'), s.languages.join()], ['low-light vision', s.senses.includes('low-light-vision'), s.senses.join()]]],
  ['dwarf', {}, (s) => [['darkvision', s.senses.includes('darkvision'), s.senses.join()], ['Speed 25 -> 20', s.speeds['land'] === 20, JSON.stringify(s.speeds)], ['Dwarven', s.languages.includes('dwarven')]]],
  ['elf', {}, (s) => [['Elven', s.languages.includes('elven')], ['Speed stays 25', s.speeds['land'] === 25]]],
  ['gnome', {}, (s) => [['Small', s.size === 'sm', s.size], ['Fey + Gnomish', has(s.languages, 'fey', 'gnomish'), s.languages.join()]]],
  ['goblin', {}, (s) => [['Small', s.size === 'sm', s.size], ['trait goblin', has(s.traits, 'goblin', 'humanoid'), s.traits.join()]]],
  ['halfling', {}, (s) => [['Small', s.size === 'sm', s.size], ['Keen Eyes', s.items.includes('Keen Eyes'), s.items.join()]]],
  ['hobgoblin', {}, (s) => [['Medium', s.size === 'med', s.size], ['Goblin', s.languages.includes('goblin')]]],
  ['kholo', {}, (s) => [['Kholo', speaks(s, 'kholo'), s.languages.join()]]],
  ['kobold', {}, (s) => [['Sakvroth', speaks(s, 'sakvroth'), s.languages.join()], ['Small', s.size === 'sm', s.size]]],
  ['leshy', {}, (s) => [
    ['leshy + plant, no human or humanoid', has(s.traits, 'leshy', 'plant') && !has(s.traits, 'human') && !has(s.traits, 'humanoid'), s.traits.join()],
    ['Verdant Burst', s.items.includes('Verdant Burst'), s.items.join()],
  ]],
  ['lizardfolk', {}, (s) => [['Iruxi', speaks(s, 'iruxi'), s.languages.join()], ['swim 15', s.speeds['swim'] === 15, JSON.stringify(s.speeds)], ['Deep Breath', s.items.includes('Deep Breath')]]],
  ['merfolk', {}, (s) => [['Speed 5, swim 25', s.speeds['land'] === 5 && s.speeds['swim'] === 25, JSON.stringify(s.speeds)], ['Thalassic', s.languages.includes('thalassic')]]],
  ['orc', {}, (s) => [['Orcish', s.languages.includes('orcish'), s.languages.join()]]],
  ['ratfolk', {}, (s) => [['Ysoki', s.languages.includes('ysoki'), s.languages.join()]]],
  ['tengu', {}, (s) => [['Tengu', speaks(s, 'tengu'), s.languages.join()]]],
  ['tripkee', {}, (s) => [['Tripkee', speaks(s, 'tripkee'), s.languages.join()], ['Small', s.size === 'sm', s.size]]],
  ['mythic-ambusher', {}, (s) => [
    ['trait mythic', has(s.traits, 'mythic'), s.traits.join()],
    ['Stealth extreme (+15)', s.skills['stealth'] === 15, JSON.stringify(s.skills)],
    ['Reflex resilience, Mythic Skill', has(s.items, 'Mythic Resilience (Reflex)', 'Mythic Power', 'Mythic Skill'), s.items.join()],
  ]],
  ['mythic-brute', {}, (s) => [
    ['Athletics extreme (+15)', s.skills['athletics'] === 15, JSON.stringify(s.skills)],
    ['Mythic Resistance and Ferocity', has(s.items, 'Mythic Resistance', 'Mythic Ferocity', 'Titanic Might'), s.items.join()],
  ]],
  ['mythic-caster', {}, (s) => [['Recharge and Mythic Knowledge', has(s.items, 'Recharge', 'Mythic Knowledge'), s.items.join()]]],
  ['mythic-striker', {}, (s) => [
    ['Acrobatics extreme (+15)', s.skills['acrobatics'] === 15, JSON.stringify(s.skills)],
    ['Deadly Striker and Unimpeded', has(s.items, 'Deadly Striker', 'Unimpeded'), s.items.join()],
  ]],
  ['amphibious', {}, (s) => [
    ['trait amphibious', has(s.traits, 'amphibious'), s.traits.join()],
    ['low-light vision', s.senses.includes('low-light-vision'), s.senses.join()],
    ['swim 15 (half of 25, at least 15)', s.speeds['swim'] === 15, JSON.stringify(s.speeds)],
    ['Drag Along', s.items.includes('Drag Along')],
  ]],
  ['frostbound', {}, (s) => [
    ['resist cold 5, weak 5 to fire', s.resistances['cold']?.value === 5 && s.weaknesses['fire'] === 5, JSON.stringify([s.resistances, s.weaknesses])],
    ['Snow Spray', s.items.includes('Snow Spray'), s.items.join()],
  ]],
  ['miniature', {}, (s) => [['Tiny', s.size === 'tiny', s.size], ['Scamper Underfoot', s.items.includes('Scamper Underfoot')]]],
  ['sandbound', {}, (s) => [
    ['resist fire 5, weak 5 to cold', s.resistances['fire']?.value === 5 && s.weaknesses['cold'] === 5, JSON.stringify([s.resistances, s.weaknesses])],
    ['burrow 10', s.speeds['burrow'] === 10, JSON.stringify(s.speeds)],
  ]],
  ['twinned', {}, (s) => [['three abilities', has(s.items, 'Independent Brains', 'Gnaw Free', 'Reactive Strike'), s.items.join()]]],
  ['experimental-cryptid', {}, (s) => [
    ['level 4 -> 5, HP 60 -> 75', s.level === 5 && s.hpMax === 75, `${s.level} ${s.hpMax}`],
    ['AC, saves and Perception +1', s.ac === base.ac + 1 && s.perception === base.perception + 1 && s.saves.every((v, i) => v === base.saves[i]! + 1), JSON.stringify([s.ac, s.perception, s.saves])],
    ['trait experiment, darkvision', has(s.traits, 'experiment') && s.senses.includes('darkvision'), s.traits.join()],
    ['Energy Wave and Power Surge', has(s.items, 'Energy Wave', 'Power Surge'), s.items.join()],
  ]],
  ['mutant-cryptid', {}, (s) => [
    ['rare', s.rarity === 'rare', s.rarity],
    ['Unusual Bane and all three powers', has(s.items, 'Unusual Bane', 'Explosive End', 'Shifting Iridescence', 'Marrowlance'), s.items.join()],
  ]],
  ['primeval-cryptid', { picks: ['grasp-for-life', 'broken-arsenal'] }, (s) => [
    ['Large, uncommon', s.size === 'lg' && s.rarity === 'uncommon', `${s.size} ${s.rarity}`],
    ['the two picked', has(s.items, 'Grasp for Life', 'Broken Arsenal') && !s.items.includes('Stench'), s.items.join()],
  ]],
  ['rumored-cryptid', { picks: ['hybrid-climb', 'howl'] }, (s) => [
    ['rare, darkvision', s.rarity === 'rare' && s.senses.includes('darkvision'), `${s.rarity} ${s.senses.join()}`],
    ['Stealth +1', s.skills['stealth'] === base.skills['stealth']! + 1, JSON.stringify(s.skills)],
    ['climb 25', s.speeds['climb'] === 25, JSON.stringify(s.speeds)],
    ['Stalk and Howl', has(s.items, 'Stalk', 'Vanishing Escape', 'Howl'), s.items.join()],
  ]],
  ['winged', {}, (s) => [['fly 25', s.speeds['fly'] === 25, JSON.stringify(s.speeds)], ['Dropping Dodge', s.items.includes('Dropping Dodge')]]],
  ['corrupt', {}, (s) => [
    ['Will -1', s.saves[2] === base.saves[2]! - 1, `${base.saves} -> ${s.saves}`],
    ['Deception high (+12)', s.skills['deception'] === Math.max(12, base.skills['deception']!), JSON.stringify(s.skills)],
    ['Official Bully', s.items.includes('Official Bully'), s.items.join()],
  ]],
  ['guerrilla', {}, (s) => [
    ['Stealth high (+12)', s.skills['stealth'] === Math.max(12, base.skills['stealth']!), JSON.stringify(s.skills)],
    ['Sneak Attack and Pounce', has(s.items, 'Sneak Attack', 'Pounce'), s.items.join()],
  ]],
  ['retired', {}, (s) => [
    ['level 4 -> 3', s.level === 3, String(s.level)],
    ['Rusty: AC and Perception -1', s.ac === base.ac - 1 && s.perception === base.perception - 1, JSON.stringify([s.ac, s.perception])],
    ['Rusty and Still Got It!', has(s.items, 'Rusty', 'Still Got It!'), s.items.join()],
  ]],
  ['union-organizer', {}, (s) => [
    ['Diplomacy not lowered', s.skills['diplomacy']! >= base.skills['diplomacy']!, JSON.stringify(s.skills)],
    ['Solidarity', s.items.includes('Solidarity'), s.items.join()],
  ]],
  ['secret-society-member', {}, (s) => [
    ['level 4 -> 5, HP 60 -> 75', s.level === 5 && s.hpMax === 75, `${s.level} ${s.hpMax}`],
    ['Deception and Society high (+13)', s.skills['deception'] === Math.max(13, base.skills['deception']! + 1) && s.skills['society'] === Math.max(13, base.skills['society']! + 1), JSON.stringify(s.skills)],
    ['Connected, Shibboleth, Tag Team', has(s.items, 'Connected', 'Shibboleth', 'Not Today!', 'Prepared Diversion', 'Tag Team'), s.items.join()],
  ]],
  ['broodpiercer', {}, (s) => [
    ['level 4 -> 5, HP 60 -> 75', s.level === 5 && s.hpMax === 75, `${s.level} ${s.hpMax}`],
    ['four host abilities', has(s.items, 'Cold Stasis', 'Fumbling Dodge', 'Erratic Barrage', 'Induce Frenzy'), s.items.join()],
  ]],
  ['aerial', {}, (s) => [['fly 25', s.speeds['fly'] === 25, JSON.stringify(s.speeds)]]],
  ['environmental-adaptation', { picks: ['temperature-adaptation', 'climb'] }, (s) => [
    ['climb 10', s.speeds['climb'] === 10, JSON.stringify(s.speeds)],
    ['protections and Temperature Adaptation only', has(s.items, 'Environmental Protections', 'Temperature Adaptation') && !s.items.includes('Terrain Adaptation'), s.items.join()],
  ]],
  ['hardlight', {}, (s) => [
    ['traits construct, tech', has(s.traits, 'construct', 'tech'), s.traits.join()],
    ['machine immunities', has(s.immunities, 'bleed', 'healing', 'nonlethal-attacks', 'spirit', 'vitality', 'void'), s.immunities.join()],
    ['weak 5 to electricity and force', s.weaknesses['electricity'] === 5 && s.weaknesses['force'] === 5, JSON.stringify(s.weaknesses)],
    ['resist physical 5', s.resistances['physical']?.value === 5, JSON.stringify(s.resistances)],
    ['darkvision and Tethered', s.senses.includes('darkvision') && s.items.includes('Tethered'), `${s.senses} ${s.items}`],
  ]],
  ['interstellar', {}, (s) => [
    ['trait cosmic', has(s.traits, 'cosmic'), s.traits.join()],
    ['immune to cold and radiation', has(s.immunities, 'cold', 'radiation'), s.immunities.join()],
    ['fly 25', s.speeds['fly'] === 25, JSON.stringify(s.speeds)],
  ]],
  ['magical', {}, (s) => [['Magical Resilience', s.items.includes('Magical Resilience'), s.items.join()]]],
  ['marine', {}, (s) => [
    ['trait amphibious', has(s.traits, 'amphibious'), s.traits.join()],
    ['swim 15', s.speeds['swim'] === 15, JSON.stringify(s.speeds)],
    ['low-light vision and scent', has(s.senses, 'low-light-vision', 'scent'), s.senses.join()],
  ]],
  ['nanite', {}, (s) => [
    ['nanite immunities', has(s.immunities, 'acid', 'critical-hits', 'mental', 'precision', 'visual'), s.immunities.join()],
    ['three abilities', has(s.items, 'All-Around Vision', 'Compression', 'Nanite Surge'), s.items.join()],
  ]],
  ['robotic', {}, (s) => [
    ['traits construct, robot, tech', has(s.traits, 'construct', 'robot', 'tech'), s.traits.join()],
    ['weak 5 to electricity', s.weaknesses['electricity'] === 5, JSON.stringify(s.weaknesses)],
    ['mental immunity', has(s.immunities, 'mental', 'death-effects'), s.immunities.join()],
  ]],
  ['sapient', {}, (s) => [['not mindless', !s.traits.includes('mindless'), s.traits.join()]]],
  ['warped', {}, (s) => [
    ['trait mutant', has(s.traits, 'mutant'), s.traits.join()],
    ['Not Really There and Unsettling', has(s.items, 'Not Really There', 'Unsettling'), s.items.join()],
  ]],
  ['zombie', {}, (s) => [
    ['HP 60 -> 80', s.hpMax === 80, String(s.hpMax)],
    ['weak 5 to vitality and slashing', s.weaknesses['vitality'] === 5 && s.weaknesses['slashing'] === 5, JSON.stringify(s.weaknesses)],
    ['slowed 1', s.slowed, s.items.join()],
    ['mental immunity', has(s.immunities, 'mental')],
  ]],
];

for (const [id, choices, expect] of CASES) {
  const warningsBefore = ruleWarnings.length;
  await apply(id, choices);
  const after = await snapshot(page, actorId);
  for (const [name, ok, detail] of expect(after)) check(`${id}: ${name}`, ok, detail ?? '');
  check(`${id}: every trait and language is one the system knows`, after.unknown.length === 0, after.unknown.join());
  check(`${id}: no rule element warnings`, ruleWarnings.length === warningsBefore, ruleWarnings.slice(warningsBefore).join(' | '));
  const removed = await remove(id);
  const back = await snapshot(page, actorId);
  check(`${id}: removing it restores the NPC`, removed > 0 && JSON.stringify(back) === JSON.stringify(base), removed > 0 ? '' : 'nothing removed');
}

// Two templates that both change Hit Points: each keeps its own modifier.
await apply('wood');
await apply('skeleton');
const twoHp = await snapshot(page, actorId);
check('Wood + Skeleton stack their Hit Points', twoHp.hpMax === 70, `60 + 20 - 10 -> ${twoHp.hpMax}`);
await remove('wood');
await remove('skeleton');

// Stacking: Elite on top of Skeleton. Both change Hit Points; Skeleton's cut must land on Elite's total.
await page.evaluate(async (id) => {
  const g = globalThis as any;
  await g.game.actors.get(id).applyAdjustment('elite');
}, actorId);
const elite = await snapshot(page, actorId);
await apply('skeleton');
const stacked = await snapshot(page, actorId);
check('Elite + Skeleton stack', elite.hpMax > 60 && stacked.hpMax === elite.hpMax - 10 && stacked.resistances['fire']?.value === 3, `elite ${elite.hpMax}, both ${stacked.hpMax}`);
await remove('skeleton');

// The way a GM does it: the sheet's button, the dialog's own controls and its Apply button.
const DIALOG = 'dialog.application:has(select[name=template])';
const openFromSheet = async () => {
  await page.evaluate(async (id) => {
    const sheet = (globalThis as any).game.actors.get(id).sheet;
    await sheet.render(true);
    for (let i = 0; i < 50 && !sheet.element?.[0]; i++) await new Promise((r) => setTimeout(r, 100));
    // Foundry only listens to header buttons 500 ms after a window first renders.
    await new Promise((r) => setTimeout(r, 1000));
    sheet.element[0].querySelector('.creature-templates').click();
  }, actorId);
  await page.waitForSelector(DIALOG);
};
const pressApply = async () => {
  await page.click(`${DIALOG} button[data-action="ok"]`, { noWaitAfter: true });
  await page.waitForSelector(DIALOG, { state: 'detached' });
};
const applied = (id: string) =>
  page.waitForFunction(
    ([actor, t]) => {
      const g = globalThis as any;
      return g.game.modules.get('creature-template-applier').api.applied(g.game.actors.get(actor)).includes(t);
    },
    [actorId, id] as const,
    { timeout: 60_000, polling: 500 },
  );
const options = () => page.locator(`${DIALOG} select[name=template] option`).evaluateAll((all) => all.map((o: any) => o.value));

await openFromSheet();
await page.selectOption(`${DIALOG} select[name=template]`, 'undead');
await page.check(`${DIALOG} input[name=mindless]`);
await pressApply();
await applied('undead');
const viaDialog = await snapshot(page, actorId);
check('the dialog applies the template with its Mindless choice', has(viaDialog.traits, 'undead', 'mindless') && viaDialog.items.includes('Template: Undead (mindless)'), viaDialog.items.join());

await openFromSheet();
check('the dialog no longer offers an applied template', !(await options()).includes('undead'));
await page.check(`${DIALOG} input[name="remove.undead"]`);
await pressApply();
await page.waitForFunction(
  (actor) => {
    const g = globalThis as any;
    return g.game.modules.get('creature-template-applier').api.applied(g.game.actors.get(actor)).length === 0;
  },
  actorId,
  { timeout: 60_000, polling: 500 },
);
const removedViaDialog = await snapshot(page, actorId);
check('the dialog removes a template it is asked to', !removedViaDialog.traits.includes('undead'), removedViaDialog.traits.join());

await openFromSheet();
await page.selectOption(`${DIALOG} select[name=template]`, 'mutant-cryptid');
await page.uncheck(`${DIALOG} input[name="pick.mutant-cryptid.explosive-end"]`);
await pressApply();
await applied('mutant-cryptid');
const picked = await snapshot(page, actorId);
check('an unticked pick is left out and the ticked ones are added', !picked.items.includes('Explosive End') && picked.items.includes('Marrowlance'), picked.items.join());
await remove('mutant-cryptid');
await page.evaluate(async (id) => (globalThis as any).game.actors.get(id).sheet.close(), actorId);

await page.evaluate(async (id) => (globalThis as any).game.actors.get(id).delete(), actorId);
const summary = summarizeLiveCheck(results);
console.log(`\n${summary.passed}/${summary.total} passed`);
process.exitCode = summary.exitCode;
