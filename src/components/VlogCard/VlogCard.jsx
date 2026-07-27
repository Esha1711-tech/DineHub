import { Play, Eye, ThumbsUp, Clock } from 'lucide-react'

function VlogCard({ video, featured = false }) {
  if (featured) {
    return (
      <div className="card overflow-hidden group">
        <div className="relative h-80 overflow-hidden">
          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <button className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
              <Play className="h-7 w-7 text-white ml-1" fill="white" />
            </div>
          </button>
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="badge bg-gold text-white text-xs font-bold mb-2">{video.category}</span>
            <h3 className="text-xl font-display font-bold text-white mb-2">{video.title}</h3>
            <div className="flex items-center gap-4 text-white/70 text-sm">
              <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {video.views}</span>
              <span className="flex items-center gap-1"><ThumbsUp className="h-3.5 w-3.5" /> {video.likes}</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {video.duration}</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card overflow-hidden group">
      <div className="relative h-44 overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
        <button className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center shadow-xl">
            <Play className="h-5 w-5 text-white ml-0.5" fill="white" />
          </div>
        </button>
        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-medium">{video.duration}</span>
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold text-dark text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">{video.title}</h3>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>{video.creator}</span>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {video.views}</span>
            <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" /> {video.likes}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VlogCard