import type { Translation } from '../interfaces';
import type { Language } from '../types';
import { en } from './en';
import { pl } from './pl';

export const translations: Record<Language, Translation> = { en, pl };
