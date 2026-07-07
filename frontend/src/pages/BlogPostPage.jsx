import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api/client';
import { useSeo } from '../hooks/useSeo';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useSeo({
    title: post ? post.meta_title || post.title : 'Loading...',
    description: post ? post.meta_description || post.excerpt : undefined,
  });

  useEffect(() => {
    setLoading(true);
    api.getPost(slug)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="container error-page"><h1>Post not found</h1><Link to="/blog">Back to blog</Link></div>;
  if (!post) return null;

  const date = new Date(post.published_at).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <article className="blog-post">
      <header className="page-hero">
        <div className="container">
          <div className="post-meta">
            {post.category_name && (
              <Link to={`/category/${post.category_slug}`}>{post.category_name}</Link>
            )}
            <time>{date}</time>
            <span className="post-type">{post.post_type}</span>
          </div>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}
        </div>
      </header>

      <div className="container post-content">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>

      <div className="container post-footer">
        <Link to="/blog" className="btn btn-outline">← Back to Blog</Link>
      </div>
    </article>
  );
}
