import { describe, expect, it } from 'vitest';
import { getProjectSlugFromPath, isProjectPath } from './analytics';

describe('analytics route parsing', () => {
  it('matches only a single project slug under /work', () => {
    expect(isProjectPath('/work/retro-lines')).toBe(true);
    expect(isProjectPath('/work/')).toBe(false);
    expect(isProjectPath('/work/retro-lines/story')).toBe(false);
    expect(isProjectPath('/blog/retro-lines')).toBe(false);
  });

  it('returns the project slug only for a project route', () => {
    expect(getProjectSlugFromPath('/work/retro-lines')).toBe('retro-lines');
    expect(getProjectSlugFromPath('/work/retro-lines/story')).toBeNull();
  });
});
