// Plugin local (pas dans Chronicle) : carrousel de stories dans les articles.
import type { PluginManifest } from '../types';
import Stories from './Stories.astro';

export const stories: PluginManifest = {
  id: 'stories',
  featureFlag: 'enabled',
  name: 'Stories',
  pages: {},
  slots: [{ slot: 'post-stories', component: Stories }],
  dataHooks: {},
  settingsSchema: ['stories'],
};

export default stories;
