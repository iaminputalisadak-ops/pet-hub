import { useParams, Link } from 'react-router-dom';
import { staticPages } from '../data/staticPages';
import { useSeo } from '../hooks/useSeo';

export default function StaticPage() {
  const { slug } = useParams();
  const page = staticPages[slug];

  useSeo({
    title: page ? page.title : 'Page Not Found',
    description: page?.description,
  });

  if (!page) {
    return (
      <div className="container error-page">
        <h1>Page not found</h1>
        <p>The page you are looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Go home</Link>
      </div>
    );
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>{page.title}</h1>
          {page.intro && <p>{page.intro}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container prose-narrow">
          {page.sections.map((section) => (
            <div key={section.heading} className="content-block">
              <h2>{section.heading}</h2>
              {section.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
