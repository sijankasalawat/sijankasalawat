import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from '../layout/PageHero';
import { FeaturesSection } from '../FeaturesSection';

/** Projects page — reuses the homepage project grid (with category filters). */
const Project = () => {
  usePageMeta(
    'Projects',
    'Web applications and websites built by Sijan Kasalawat, including e-commerce, investment and ERP projects built with React, Next.js, Node.js and MongoDB.'
  );

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected work."
        description="Web apps and websites I've designed and built for real clients."
      />
      <FeaturesSection />
    </>
  );
};

export default Project;
