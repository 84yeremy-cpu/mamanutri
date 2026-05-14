import { useState } from 'react'
import { Heart, MessageCircle, MoreHorizontal, Send } from 'lucide-react'

const AVATAR_COLORS = [
  'bg-sage-100 text-sage-700',
  'bg-sky-100 text-sky-700',
  'bg-blush-100 text-blush-700',
  'bg-honey-100 text-honey-700',
  'bg-purple-100 text-purple-700',
]

function getAvatarColor(name) {
  const idx = (name.charCodeAt(0) + (name.charCodeAt(1) ?? 0)) % AVATAR_COLORS.length
  return AVATAR_COLORS[idx]
}

function ReplyInput({ onSubmit, onCancel }) {
  const [text, setText] = useState('')
  const handleSend = () => {
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }
  return (
    <div className="mt-3 flex items-end gap-2">
      <textarea
        value={text} onChange={e => setText(e.target.value)}
        placeholder="Escribe tu respuesta..." rows={2}
        className="form-input flex-1 resize-none text-xs py-2"
        onKeyDown={e => {
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
          if (e.key === 'Escape') onCancel()
        }}
        autoFocus
      />
      <div className="flex flex-col gap-1.5">
        <button onClick={handleSend} disabled={!text.trim()}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-sage-500 text-white hover:bg-sage-600 disabled:opacity-40 transition-colors">
          <Send size={14} />
        </button>
        <button onClick={onCancel}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 transition-colors text-xs">
          ✕
        </button>
      </div>
    </div>
  )
}

export default function CommentCard({ comment, isReply = false }) {
  const [liked,     setLiked]     = useState(false)
  const [likeCount, setLikeCount] = useState(comment.likes ?? 0)
  const [showReply, setShowReply] = useState(false)
  const [replies,   setReplies]   = useState(comment.replies ?? [])

  const avatarColor = getAvatarColor(comment.author)

  const handleLike = () => {
    setLiked(prev => !prev)
    setLikeCount(prev => prev + (liked ? -1 : 1))
  }

  const handleReply = (text) => {
    const newReply = {
      id: `reply-${Date.now()}`, author: 'Sara López', initials: 'SL',
      week: 22, timeAgo: 'Ahora', text, likes: 0, isOwn: true,
    }
    setReplies(prev => [...prev, newReply])
    setShowReply(false)
  }

  return (
    <div className={isReply ? 'ml-10 mt-3' : ''}>
      <article className={`border rounded-2xl p-4 ${isReply ? 'bg-sage-50/60 border-sage-100' : 'bg-white border-gray-100'} ${comment.isOwn ? 'border-sage-200 bg-sage-50/40' : ''}`}>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${avatarColor}`}>
              {comment.initials ?? comment.author.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-800">{comment.author}</span>
                {comment.isOwn && <span className="text-xs font-semibold text-sage-500 bg-sage-50 border border-sage-200 px-1.5 py-0.5 rounded-full">Tú</span>}
                {comment.isExpert && <span className="text-xs font-semibold text-sky-600 bg-sky-50 border border-sky-200 px-1.5 py-0.5 rounded-full">⚕️ Experta</span>}
              </div>
              <p className="text-xs text-gray-400">Semana {comment.week} · {comment.timeAgo}</p>
            </div>
          </div>
          <button className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-300 hover:bg-gray-100">
            <MoreHorizontal size={15} />
          </button>
        </div>

        <p className="text-sm text-gray-700 leading-relaxed mb-3">{comment.text}</p>

        {comment.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {comment.tags.map(tag => <span key={tag} className="nutrient-tag">#{tag}</span>)}
          </div>
        )}

        <div className="flex items-center gap-4 pt-2 border-t border-gray-50">
          <button onClick={handleLike}
            className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${liked ? 'text-blush-500' : 'text-gray-400 hover:text-blush-400'}`}>
            <Heart size={15} className={liked ? 'fill-blush-400 scale-110' : ''} />
            <span>{likeCount}</span>
          </button>
          {!isReply && (
            <button onClick={() => setShowReply(prev => !prev)}
              className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-sage-500 transition-colors">
              <MessageCircle size={15} />
              <span>Responder {replies.length > 0 ? `(${replies.length})` : ''}</span>
            </button>
          )}
        </div>

        {showReply && <ReplyInput onSubmit={handleReply} onCancel={() => setShowReply(false)} />}
      </article>

      {replies.length > 0 && (
        <div className="space-y-2">
          {replies.map(reply => <CommentCard key={reply.id} comment={reply} isReply />)}
        </div>
      )}
    </div>
  )
}