"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Song } from "@/lib/data-structures"

interface ManualAddModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddSong: (song: Song) => void
}

export function ManualAddModal({ open, onOpenChange, onAddSong }: ManualAddModalProps) {
  const [name, setName] = useState("")
  const [artist, setArtist] = useState("")
  const [album, setAlbum] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim() || !artist.trim()) return

    const song: Song = {
      id: `manual-${Date.now()}`,
      name: name.trim(),
      artist: artist.trim(),
      album: album.trim() || undefined
    }

    onAddSong(song)
    setName("")
    setArtist("")
    setAlbum("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Adicionar Música Manualmente</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Preencha os dados da música para adicionar à playlist
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground">Nome da Música *</Label>
            <Input
              id="name"
              placeholder="Ex: Bohemian Rhapsody"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-input border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="artist" className="text-foreground">Artista *</Label>
            <Input
              id="artist"
              placeholder="Ex: Queen"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              className="bg-input border-border"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="album" className="text-foreground">Álbum</Label>
            <Input
              id="album"
              placeholder="Ex: A Night at the Opera"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
              className="bg-input border-border"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!name.trim() || !artist.trim()}>
              Adicionar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
