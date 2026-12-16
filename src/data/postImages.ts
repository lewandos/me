export const postImages: Record<string, { src: string; alt: string }> = {
  'lift-and-shift-as-anchor-in-your-way-of-modernisation': {
    src: '/images/place/au-from-felsenegg.webp',
    alt: 'Lake Zurich and the Au peninsula seen from the Felsenegg ridge',
  },
  'migration-to-switzerland': {
    src: '/images/place/zurichsee-view.webp',
    alt: 'Lake Zurich and the Alps seen from the hills above the lake',
  },
  'ai-and-the-digital-future-a-glimpse-into-the-maelstrom-of-social-media-evolution': {
    src: '/images/plates/cloud-atlas.webp',
    alt: 'Six plates of cloud types from an 1896 international cloud atlas',
  },
  'mastering-productivity-with-the-888-rule-a-guide-to-time-management': {
    src: '/images/place/old-town-dusk.webp',
    alt: 'A narrow cobbled street in a Swiss old town at dusk',
  },
  'why-im-working-also-on-weekends': {
    src: '/images/blog/weekends.webp',
    alt: 'A person working at night',
  },
  'restart-reboot-reset-recreation': {
    src: '/images/place/au-lake.webp',
    alt: 'The village of Au on the shore of Lake Zurich',
  },
  'using-properties-in-jenkins-scripted-pipeline': {
    src: '/images/blog/jenkins-properties.webp',
    alt: 'Jenkins pipeline configuration screenshot',
  },
  'decrypt-easyscp-db-password': {
    src: '/images/plates/cloud-engraving.webp',
    alt: 'An 1896 plate showing cloud types',
  },
};

export function imageFor(slug: string) {
  return postImages[slug] ?? { src: '/images/place/au-from-felsenegg.webp', alt: 'Lake Zurich' };
}
