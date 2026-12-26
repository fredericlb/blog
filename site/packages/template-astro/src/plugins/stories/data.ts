import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { resolveDataDir } from '../../data/dataDir';

/** Une entrée de data/posts/<id>/stories.yml ; les fichiers sont à côté. */
export interface Story {
  /** Nom de fichier sans extension : <file>.webp (image ou affiche) et <file>.mp4 */
  file: string;
  date?: string;
  width: number;
  height: number;
  video?: boolean;
  /** true : sous-titres français dans <file>.vtt */
  subtitles?: boolean;
  alt?: string;
}

export function readStories(postId: string): Story[] {
  const file = path.join(resolveDataDir(), 'posts', postId, 'stories.yml');
  if (!fs.existsSync(file)) return [];
  const list = YAML.parse(fs.readFileSync(file, 'utf-8'));
  return Array.isArray(list) ? list : [];
}
