import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { CategoryCard, ProductCard, PostCard, PickCard } from '../components/Cards';
import { FaqSection, Newsletter, TrustBadges } from '../components/Sections';
import { petPicks } from '../data/homeSections';
import { useSeo } from '../hooks/useSeo';

const categoryGroups = [
  { parent: 'dog-supplies', title: 'Dog Supplies', items: ['dog-toys', 'dog-beds', 'dog-grooming', 'dog-bowls'] },
  { parent: 'cat-supplies', title: 'Cat Supplies', items: ['cat-toys', 'cat-beds', 'cat-scratching-posts', 'cat-litter-trays'] },
  { parent: 'fish-supplies', title: 'Fish Supplies', items: ['fish-tanks', 'aquarium-lighting', 'aquarium-decor', 'fish-food'] },
];

export default function Home() {
  useSeo({
    title: 'Best Pet Supplies UK - Dog, Cat & Fish',
    description:
      'Discover the best pet supplies in the UK. Expert reviews, buying guides, and top-rated products for dogs, cats, fish, and small pets.',
  });

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [posts, setPosts] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getCategories(),
      api.getProducts({ featured: '1', limit: '4' }),
      api.getPosts({ limit: '4' }),
      api.getFaqs('home'),
    ])
      .then(([cats, prods, blogPosts, faqList]) => {
        setCategories(cats);
        setProducts(prods);
        setPosts(blogPosts);
        setFaqs(faqList);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const getCategory = (slug) => categories.find((c) => c.slug === slug);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Best Pet Supplies Online</h1>
          <h2>Top Rated Best Pet Supplies for Dogs & Cats</h2>
          <p>
            Discover trusted pet products, expert buying guides, and top-rated
            accessories for happy, healthy pets.
          </p>
          <div className="hero-cta">
            <Link to="/category/dog-supplies" className="btn btn-primary">Shop Dog Supplies</Link>
            <Link to="/category/cat-supplies" className="btn btn-secondary">Shop Cat Supplies</Link>
            <Link to="/category/fish-supplies" className="btn btn-secondary">Shop Fish Supplies</Link>
          </div>
          <TrustBadges />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          {categoryGroups.map((group) => (
            <div key={group.parent} className="category-group">
              <h3>{group.title}</h3>
              <div className="grid grid-4">
                {group.items.map((slug) => {
                  const cat = getCategory(slug);
                  return cat ? <CategoryCard key={slug} category={cat} /> : null;
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Top Rated Pet Products</h2>
          <div className="grid grid-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <p className="affiliate-disclosure">
            As an Amazon Associate, PetHub Online earns from qualifying purchases.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Latest Pet Guides</h2>
          <div className="grid grid-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/blog" className="btn btn-outline">View All Guides</Link>
          </div>
        </div>
      </section>

      {petPicks.map((group, index) => (
        <section key={group.title} className={`section ${index % 2 === 0 ? 'section-alt' : ''}`}>
          <div className="container">
            <h2 className="section-title">{group.title}</h2>
            <div className="grid grid-4">
              {group.items.map((item) => (
                <PickCard key={item.name} pick={item} />
              ))}
            </div>
            <p className="affiliate-disclosure">
              As an Amazon Associate, PetHub Online earns from qualifying purchases.
            </p>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container prose-narrow">
          <h2 className="section-title">Choosing the Right Best Pet Supplies</h2>
          <p>
            The right pet supplies make a real difference to your pet's comfort, safety,
            enrichment, and overall wellbeing. At Pet Hub Online, we research and review
            hundreds of products to help UK pet owners make informed decisions. From durable
            dog toys to orthopaedic beds, interactive cat enrichment to aquarium essentials,
            every recommendation is based on quality, safety, and value for money.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Why Trust PetHub Online?</h2>
          <div className="grid grid-4 trust-grid">
            <div className="trust-card">
              <span>🔍</span>
              <h3>Researched Recommendations</h3>
              <p>Every product guide is based on thorough research and real-world testing.</p>
            </div>
            <div className="trust-card">
              <span>❤</span>
              <h3>Customer-Focused Selections</h3>
              <p>We recommend products that genuinely help pets, not just products that pay commissions.</p>
            </div>
            <div className="trust-card">
              <span>🔄</span>
              <h3>Updated Product Guides</h3>
              <p>Our guides are refreshed regularly to include the latest products and pricing.</p>
            </div>
            <div className="trust-card">
              <span>🛡</span>
              <h3>Safety-Focused</h3>
              <p>Pet safety is our top priority. We only recommend products that meet UK safety standards.</p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <Newsletter />

      <section className="cta-banner">
        <div className="container">
          <h2>Find the Best Pet Supplies for Your Pets</h2>
          <p>Browse our expert-reviewed guides and find the perfect products for your dog, cat, or fish.</p>
          <div className="hero-cta">
            <Link to="/category/dog-supplies" className="btn btn-primary">Browse Dog Supplies</Link>
            <Link to="/category/cat-supplies" className="btn btn-secondary">Browse Cat Supplies</Link>
            <Link to="/category/fish-supplies" className="btn btn-secondary">Browse Fish Supplies</Link>
          </div>
        </div>
      </section>
    </>
  );
}
