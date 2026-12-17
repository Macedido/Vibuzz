import { describe, expect, it } from 'vitest';
import { maturityRule } from '../src/modules/intelligence/prompts';

describe('adult model rule', () => {
  const adult = { isAdult: true, allowMature: true };
  it('allows explicit only with the adult model on', () => {
    expect(maturityRule({ ...adult, explicit: true }, 'mature', false)).toContain('including explicit sexual content');
    expect(maturityRule(adult, 'mature', false)).toContain('Never describe explicit sexual acts');
  });
  it('never for minors or teens', () => {
    expect(maturityRule({ ...adult, explicit: true }, 'mature', true)).not.toContain('including explicit');
    expect(maturityRule({ isAdult: false, allowMature: false, explicit: true }, 'mature', false)).toContain('teenager');
  });
});
