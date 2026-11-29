import { describe, expect, it } from 'vitest';
import { TEMPLATES, type CreatureFacts } from '../src/templates.ts';

/**
 * Built items keep their rule data independent with structuredClone. Every catalog result must be
 * cloneable, or applying a newly added template would fail at that isolation step.
 */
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

describe('template clone safety', () => {
  it('every template result can be structured-cloned with every optional pick', () => {
    for (const template of TEMPLATES) {
      const result = template.build(facts, { picks: template.picks?.map((pick) => pick.id) ?? [] });
      expect(() => structuredClone(result), template.id).not.toThrow();
    }
  });
});
