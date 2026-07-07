import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { PostCard } from '../components/Cards';
import { useSeo } from '../hooks/useSeo';

export default function BlogPage() {
  useSeo({
    title: 'Pet Guides & Blog',
    description:
      'Expert pet care tips, product reviews, and buying guides for UK dog, cat, fish, and small pet owners.',
  });

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPosts({ limit: '20' })
      .then(setPosts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Pet Guides & Blog</h1>
          <p>Expert pet care tips, product reviews, and buying guides for UK pet owners.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {posts.length === 0 && (
            <p className="empty-state">No posts yet. Check back soon!</p>
          )}
        </div>
      </section>
    </>
  );
}
