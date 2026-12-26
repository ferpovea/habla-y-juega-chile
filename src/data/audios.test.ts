import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AUDIOS } from './audios';

describe('registro de audios', () => {
  it('apunta solo a archivos que existen', () => {
    expect(Object.values(AUDIOS).filter(ruta => !existsSync(`public${ruta}`))).toEqual([]);
  });
});
