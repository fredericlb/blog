/** Métadonnées du plugin local « stories » (carrousel Instagram). */
export const storiesMeta = {
  id: 'stories',
  key: 'stories',
  name: 'Stories',
  description: 'Carrousel de stories lu dans data/posts/<id>/stories.yml',
  featureFlag: 'enabled',
  schemaId: 'chronicle:stories',
  filePath: 'data/plugins/stories/config.yml',
  format: 'yaml' as const,
  storage: 'file' as const,
  builtin: false,
};
