"use client"

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import { SongItem } from "./song-item"
import { Song } from "@/lib/data-structures"
import { ListMusic } from "lucide-react"

interface SongListProps {
  songs: Song[]
  onRemove: (id: string) => void
  onMove: (fromIndex: number, toIndex: number) => void
}

export function SongList({ songs, onRemove, onMove }: SongListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = songs.findIndex((s) => s.id === active.id)
      const newIndex = songs.findIndex((s) => s.id === over.id)
      onMove(oldIndex, newIndex)
    }
  }

  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
        <ListMusic className="h-12 w-12 mb-4 opacity-50" />
        <p className="text-lg font-medium">Playlist vazia</p>
        <p className="text-sm">Adicione músicas para começar</p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      modifiers={[restrictToVerticalAxis]}
    >
      <SortableContext items={songs.map((s) => s.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-2">
          {songs.map((song, index) => (
            <SongItem
              key={song.id}
              song={song}
              index={index}
              onRemove={onRemove}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}
