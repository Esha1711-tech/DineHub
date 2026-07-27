import { Link } from 'react-router-dom'
import { Clock, ArrowRight, User } from 'lucide-react'

function BlogCard({ post, featured = false }) {
  if (featured) {
    return (
      <div className="card overflow-hidden group">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative h-64 md:h-full overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <span className="badge bg-gold/10 text-gold-dark w-fit mb-3">{post.category}</span>
            <h3 className="text-2xl font-display font-bold text-dark mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{post.excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
              <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime}</span>
            </div>
            <Link to="#" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3">
          <span className="badge bg-white/90 text-primary text-xs font-bold">{post.category}</span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-dark mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{post.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1"><User className="h-3 w-3" /> {post.author}</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
        </div>
      </div>
    </div>
  )
}

export default BlogCard