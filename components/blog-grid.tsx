import Image from 'next/image'
import Link from 'next/link'

const blogPosts = [
  {
    id: 1,
    title: 'Blog Post One',
    slug: 'blog-post-one',
    date: 'Read More',
    image: '/images/coffee_flowers.jpg',
  },
  {
    id: 2,
    title: 'Blog Post Two',
    slug: 'blog-post-two',
    date: 'Read More',
    image: '/images/peaceful_moment.jpg',
  },
  {
    id: 3,
    title: 'Blog Post Three',
    slug: 'blog-post-three',
    date: 'Read More',
    image: '/images/purple_flowers.jpg',
  },
  {
    id: 4,
    title: 'Blog Post Four',
    slug: 'blog-post-four',
    date: 'Read More',
    image: '/images/home_flowers.jpg',
  },
]

export function BlogGrid() {
  return (
    <section className="bg-background py-16 md:py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="space-y-4 cursor-pointer group">
                <div className="relative w-full h-64 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-normal text-foreground mb-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-primary underline">
                    {post.date}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
