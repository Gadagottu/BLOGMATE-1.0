import { motion } from 'framer-motion'

export const CardSkeleton = () => {
  return (
    <div className="glass-card p-6 animate-pulse">
      <div className="h-6 bg-dark-border rounded w-20 mb-3" />
      <div className="h-8 bg-dark-border rounded w-3/4 mb-2" />
      <div className="h-4 bg-dark-border rounded w-full mb-2" />
      <div className="h-4 bg-dark-border rounded w-2/3 mb-4" />
      <div className="flex gap-4">
        <div className="h-4 bg-dark-border rounded w-24" />
        <div className="h-4 bg-dark-border rounded w-16" />
      </div>
    </div>
  )
}

export const StatSkeleton = () => {
  return (
    <div className="glass-card p-6 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="w-8 h-8 bg-dark-border rounded" />
        <div className="h-10 bg-dark-border rounded w-16" />
      </div>
      <div className="h-4 bg-dark-border rounded w-24" />
    </div>
  )
}

export const BlogViewerSkeleton = () => {
  return (
    <div className="glass-card p-12 animate-pulse">
      <div className="h-6 bg-dark-border rounded w-32 mb-4" />
      <div className="h-12 bg-dark-border rounded w-3/4 mb-4" />
      <div className="h-6 bg-dark-border rounded w-full mb-6" />
      <div className="flex gap-4 mb-8">
        <div className="h-4 bg-dark-border rounded w-24" />
        <div className="h-4 bg-dark-border rounded w-24" />
        <div className="h-4 bg-dark-border rounded w-24" />
      </div>
      <div className="space-y-4">
        <div className="h-4 bg-dark-border rounded w-full" />
        <div className="h-4 bg-dark-border rounded w-full" />
        <div className="h-4 bg-dark-border rounded w-3/4" />
      </div>
    </div>
  )
}

export default CardSkeleton
