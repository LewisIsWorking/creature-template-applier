import { describe, expect, it } from 'vitest';
import { findTemplate, TEMPLATES, type Choice, type CreatureFacts } from '../src/templates.ts';

/**
 * The catalog drives the apply dialog and the removal flags. A duplicate template id makes one
 * template unreachable; a duplicate pick or ability slug silently drops or merges a GM's choice.
 */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CHOICES = new Set<Choice>(['mindless', 'bypass', 'aquatic', 'plant', 'energy', 'social']);
const facts: CreatureFacts = {
  level: 4,
  highestSpeed: 25,
  speeds: { land: 25 },
  canFly: false,
  highestSkill: 12,
  slowedUuid: 'Compendium.pf2e.conditionitems.Item.slowed',
  hasLanguages: true,
  saves: { fortitude: 10, reflex: 12, will: 8 },
  skills: { athletics: 10, stealth: 12 },
  trained: ['athletics', 'stealth'],
  traits: ['humanoid'],
  rarity: 'common',
  senses: [],
};

describe('template catalog integrity', () => {
  it('has unique, non-empty template ids and names', () => {
    const ids = TEMPLATES.map((template) => template.id);
    const names = TEMPLATES.map((template) => template.name);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
    for (const template of TEMPLATES) {
      expect(template.id, template.id).toMatch(SLUG);
      expect(template.name.trim(), template.id).toBe(template.name);
      expect(template.name, template.id).not.toBe('');
    }
  });

  it('every template has the metadata the dialog and effect description display', () => {
    for (const template of TEMPLATES) {
      expect(template.group.trim(), template.id).toBe(template.group);
      expect(template.source.trim(), template.id).toBe(template.source);
      expect(template.summary.trim(), template.id).toBe(template.summary);
      expect(template.group, template.id).not.toBe('');
      expect(template.source, template.id).not.toBe('');
      expect(template.summary, template.id).not.toBe('');
    }
  });

  it('advertises only known choices, once each', () => {
    for (const template of TEMPLATES) {
      expect(new Set(template.choices).size, template.id).toBe(template.choices.length);
      for (const choice of template.choices) expect(CHOICES.has(choice), `${template.id}: ${choice}`).toBe(true);
    }
  });

  it('has unique, non-empty pick ids and names within each template', () => {
    for (const template of TEMPLATES) {
      const picks = template.picks ?? [];
      expect(new Set(picks.map((pick) => pick.id)).size, template.id).toBe(picks.length);
      for (const pick of picks) {
        expect(pick.id, template.id).toMatch(SLUG);
        expect(pick.name.trim(), `${template.id}: ${pick.id}`).toBe(pick.name);
        expect(pick.name, `${template.id}: ${pick.id}`).not.toBe('');
      }
    }
  });

  it('builds every template with unique ability slugs, including every optional pick', () => {
    for (const template of TEMPLATES) {
      const built = template.build(facts, { picks: template.picks?.map((pick) => pick.id) ?? [] });
      const slugs = built.abilities.map((ability) => ability.slug);
      expect(new Set(slugs).size, template.id).toBe(slugs.length);
      for (const slug of slugs) expect(slug, template.id).toMatch(SLUG);
      expect(findTemplate(template.id), template.id).toBe(template);
    }
  });

  it('returns undefined for an unknown template id', () => {
    expect(findTemplate('not-a-template')).toBeUndefined();
  });
});
