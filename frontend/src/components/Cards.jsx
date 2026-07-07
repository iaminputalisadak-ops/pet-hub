import { Link } from 'react-router-dom';

export function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image_url || 'https://via.placeholder.com/400x300?text=Pet+Product'}
          alt={product.name}
          loading="lazy"
        />
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <a
          href={product.affiliate_url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="btn btn-primary"
        >
          View on Amazon
        </a>
      </div>
    </article>
  );
}

export function PickCard({ pick }) {
  return (
    <article className="category-card pick-card">
      <span className="category-icon">{pick.icon}</span>
      <h3>{pick.name}</h3>
      <p>{pick.text}</p>
      <a
        href={pick.url}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="btn btn-primary"
      >
        Shop on Amazon
      </a>
    </article>
  );
}

export function CategoryCard({ category }) {
  return (
    <Link to={`/category/${category.slug}`} className="category-card">
      <span className="category-icon">{category.icon || '🐾'}</span>
      <h3>{category.name}</h3>
      <p>{category.description}</p>
      <span className="card-link">Browse →</span>
    </Link>
  );
}

export function PostCard({ post }) {
  const date = new Date(post.published_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <article className="post-card">
      <span className="post-meta">
        {post.category_name && (
          <Link to={`/category/${post.category_slug}`}>{post.category_name}</Link>
        )}
        <time>{date}</time>
      </span>
      <h3>
        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
      </h3>
      <p>{post.excerpt}</p>
      <Link to={`/blog/${post.slug}`} className="read-more">
        Read more →
      </Link>
    </article>
  );
}
