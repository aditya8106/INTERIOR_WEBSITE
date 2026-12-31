import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { api } from '../lib/api.ts';
import { usePageMeta } from '../lib/seo.ts';
import { BLOG_CATEGORIES, type BlogPost } from '../types/index.ts';
import { PageHero } from '../components/PageHero.tsx';
import { EditorialImage } from '../components/EditorialImage.tsx';
import { STUDIO_MEDIA } from '../data/catalog.ts';

export function JournalPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);

  usePageMeta(
    activePost ? activePost.title : 'Journal',
    activePost?.excerpt || 'Design essays on stone, daylight, space planning, and luxury living.'
  );

  useEffect(() => {
    setLoading(true);
    if (slug) {
      Promise.all([
        api.getBlogPostBySlug(slug).catch(() => null),
        api.getBlogPosts().catch(() => []),
      ]).then(([post, all]) => {
        setActivePost(post);
        setPosts(all);
        setLoading(false);
      });
    } else {
      setActivePost(null);
      api.getBlogPosts().then(setPosts).finally(() => setLoading(false));
    }
  }, [slug]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  if (slug) {
    if (loading) {
      return <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#777777]">Loading…</div>;
    }
    if (!activePost) {
      return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <h1 className="font-display text-3xl">Article not found</h1>
          <Link to="/journal" className="mt-5 bg-[#202020] px-6 py-3 text-xs text-white">Back to Journal</Link>
        </div>
      );
    }
    return (
      <div className="bg-white text-[#202020]">
        <PageHero
          kicker={`${activePost.category} · ${activePost.read_time}`}
          title={activePost.title}
          image={activePost.cover_image}
        />
        <article className="mx-auto max-w-3xl px-5 py-12">
          <Link to="/journal" className="inline-flex items-center gap-2 text-xs text-[#777777] hover:text-[#202020]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
          </Link>
          <div className="mt-8 space-y-5 text-[15px] leading-[1.8] text-[#404040]">
            {activePost.content.split(/\n\s*\n/).filter(Boolean).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-12 border-t border-[#EAEAEA] pt-6">
            <Link to="/contact" className="inline-flex items-center gap-2 text-xs font-medium text-[#202020] hover:text-[#B89B72]">
              Speak With Our Studio <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#202020]">
      <PageHero
        kicker="Editorial"
        title="Journal & Inspiration"
        subtitle="Material guides, architectural studies, and quiet luxury living ideas."
        image={STUDIO_MEDIA.bedroom}
      />

      <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-8 md:px-10 lg:px-14">
        <div className="mb-8 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#EAEAEA] pb-3.5">
          {['All', ...BLOG_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`relative pb-1.5 text-xs whitespace-nowrap transition-colors ${
                selectedCategory === cat ? 'font-medium text-[#202020]' : 'text-[#777777] hover:text-[#202020]'
              }`}
            >
              {cat}
              {selectedCategory === cat && (
                <motion.span layoutId="journal-filter-underline" className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B89B72]" />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((post) => (
            <Link key={post.id} to={`/journal/${post.slug}`} data-cursor="Read" className="group block">
              <div className="overflow-hidden bg-[#F8F7F4]">
                <EditorialImage
                  src={post.cover_image}
                  alt={post.title}
                  containerClassName="aspect-[16/10] w-full"
                  className="transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <p className="mt-3 text-[11px] text-[#777777]">
                {post.category} · {post.read_time}
              </p>
              <h2 className="mt-1 font-display text-2xl font-normal text-[#202020] group-hover:text-[#947851]">
                {post.title}
              </h2>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
