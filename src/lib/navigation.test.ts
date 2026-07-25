import { describe, expect, it } from 'vitest';
import { isExternalPathOrUrl, resolveAppLink } from './navigation';

describe('isExternalPathOrUrl', () => {
  it('detects https and http absolute URLs', () => {
    expect(isExternalPathOrUrl('https://github.com')).toBe(true);
    expect(isExternalPathOrUrl('http://example.com')).toBe(true);
  });

  it('treats relative sub-paths as internal', () => {
    expect(isExternalPathOrUrl('/mail-cleaner')).toBe(false);
    expect(isExternalPathOrUrl('lego-set-tracker')).toBe(false);
  });
});

describe('resolveAppLink', () => {
  it('resolves internal sub-paths without target or rel', () => {
    expect(resolveAppLink('/mail-cleaner')).toEqual({
      href: '/mail-cleaner',
      isExternal: false,
    });
  });

  it('normalizes internal paths missing a leading slash', () => {
    expect(resolveAppLink('lego-set-tracker')).toEqual({
      href: '/lego-set-tracker',
      isExternal: false,
    });
  });

  it('resolves external absolute URLs with blank-target attrs', () => {
    expect(resolveAppLink('https://github.com')).toEqual({
      href: 'https://github.com',
      isExternal: true,
      target: '_blank',
      rel: 'noopener noreferrer',
    });

    expect(resolveAppLink('http://example.com')).toEqual({
      href: 'http://example.com',
      isExternal: true,
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it('treats relative paths as external when isExternal flag is set', () => {
    expect(
      resolveAppLink('/special-bookmark', { isExternal: true }),
    ).toEqual({
      href: '/special-bookmark',
      isExternal: true,
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });
});
