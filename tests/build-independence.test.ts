import { describe, expect, it } from 'vitest';
import { buildTemplate } from '../src/build.ts';
import { findTemplate, type CreatureFacts, type CreatureTemplate, type Rule } from '../src/templates.ts';

const facts: CreatureFacts = {
  level: 4,
  highestSpeed: 25,
  speeds: { land: 25 },
  canFly: false,
  highestSkill: 12,
  slowedUuid: null,
  hasLanguages: true,
  saves: { fortitude: 10, reflex: 12, will: 8 },
  skills: { athletics: 10 },
  trained: ['athletics'],
  traits: ['humanoid'],
  rarity: 'common',
  senses: [],
};

const effectRules = (built: ReturnType<typeof buildTemplate>): Rule[] =>
  (built.items[0]!['system'] as { rules: Rule[] }).rules;
const abilityRules = (built: ReturnType<typeof buildTemplate>): Rule[] =>
  (built.items[1]!['system'] as { rules: Rule[] }).rules;

describe('built template independence', () => {
  it('does not share nested rule data with the catalog or another application', () => {
    const mummy = findTemplate('mummy')!;
    const first = buildTemplate(mummy, facts, {});
    const second = buildTemplate(mummy, facts, {});

    const firstTraits = effectRules(first).find((rule) => rule['key'] === 'ActorTraits')!;
    (firstTraits['add'] as string[]).push('mutated');
    const firstAura = abilityRules(first)[0]!;
    (firstAura['traits'] as string[]).push('mutated');

    expect(effectRules(second).find((rule) => rule['key'] === 'ActorTraits')?.['add']).toEqual(['mummy', 'undead']);
    expect(abilityRules(second)[0]?.['traits']).toEqual(['emotion', 'fear', 'mental']);
    expect(mummy.build(facts, {}).rules.find((rule) => rule['key'] === 'ActorTraits')?.['add']).toEqual(['mummy', 'undead']);
    expect(mummy.build(facts, {}).abilities[0]?.rules?.[0]?.['traits']).toEqual(['emotion', 'fear', 'mental']);
  });

  it('returns an independent by-hand list', () => {
    const template = findTemplate('ghost')!;
    const first = buildTemplate(template, facts, {});
    const second = buildTemplate(template, facts, {});
    (first.byHand as string[]).push('mutated');

    expect(second.byHand).not.toContain('mutated');
    expect(template.build(facts, {}).byHand).not.toContain('mutated');
  });

  it('does not mutate a template that reuses its own rule and by-hand data', () => {
    const sharedRule: Rule = { key: 'ActorTraits', add: ['shared'] };
    const sharedAbilityRule: Rule = { key: 'Aura', traits: ['aura'] };
    const sharedByHand = ['Apply this by hand.'];
    const template: CreatureTemplate = {
      id: 'shared-data',
      name: 'Shared Data',
      group: 'Test',
      source: 'Test',
      choices: [],
      summary: 'A template that deliberately reuses its output objects.',
      build: () => ({
        rules: [sharedRule],
        abilities: [{
          slug: 'shared-aura',
          name: 'Shared Aura',
          actionType: 'passive',
          category: 'defensive',
          traits: [],
          description: 'Test ability.',
          rules: [sharedAbilityRule],
        }],
        byHand: sharedByHand,
      }),
    };

    const built = buildTemplate(template, facts, {});
    (effectRules(built)[0]!['add'] as string[]).push('mutated');
    (abilityRules(built)[0]!['traits'] as string[]).push('mutated');
    (built.byHand as string[]).push('mutated');

    expect(sharedRule['add']).toEqual(['shared']);
    expect(sharedAbilityRule['traits']).toEqual(['aura']);
    expect(sharedByHand).toEqual(['Apply this by hand.']);
  });
});
