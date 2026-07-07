import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { CategoryCard, ProductCard } from '../components/Cards';
import { useSeo } from '../hooks/useSeo';

export default function CategoryPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useSeo({
    title: category ? category.name : 'Pet Supplies',
    description: category?.description,
  });

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.getCategory(slug)
      .then(setCategory)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="container error-page"><h1>Category not found</h1><Link to="/">Go home</Link></div>;
  if (!category) return null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-icon">{category.icon || '🐾'}</span>
          <h1>{category.name}</h1>
          <p>{category.description}</p>
        </div>
      </section>

      {category.subcategories?.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="section-title">Browse {category.name}</h2>
            <div className="grid grid-4">
              {category.subcategories.map((sub) => (
                <CategoryCard key={sub.id} category={sub} />
              ))}
            </div>
          </div>
        </section>
      )}

      {category.products?.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">Top Products</h2>
            <div className="grid grid-4">
              {category.products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <p className="affiliate-disclosure">
              As an Amazon Associate, PetHub Online earns from qualifying purchases.
            </p>
          </div>
        </section>
      )}

      <section className="cta-banner">
        <div className="container">
          <h2>Need Help Choosing?</h2>
          <p>Read our latest pet care guides for expert advice.</p>
          <Link to="/blog" className="btn btn-primary">Browse Pet Guides</Link>
        </div>
      </section>
    </>
  );
}
