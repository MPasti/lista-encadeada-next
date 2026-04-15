"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical, Trash2, Music } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Song } from "@/lib/data-structures"

interface SongItemProps {
  song: Song
  index: number
  onRemove: (id: string) => void
}

export function SongItem({ song, index, onRemove }: SongItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: song.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return ""
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-3 p-3 rounded-lg bg-card border border-border transition-all ${
        isDragging ? "opacity-50 shadow-lg scale-[1.02]" : "hover:bg-secondary/50"
      }`}
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors"
      >
        <GripVertical className="h-5 w-5" />
      </button>

      <span className="w-8 text-sm text-muted-foreground font-mono">
        {String(index + 1).padStart(2, "0")}
      </span>

      {song.artworkUrl ? (
        <img
          src={song.artworkUrl}
          alt={`Capa de ${song.album || song.name}`}
          className="w-12 h-12 rounded object-cover"
        />
      ) : (
        <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center">
          <Music className="h-5 w-5 text-muted-foreground" />
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="font-medium truncate text-foreground">{song.name}</p>
        <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
      </div>

      {song.duration && (
        <span className="text-sm text-muted-foreground font-mono">
          {formatDuration(song.duration)}
        </span>
      )}

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(song.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
