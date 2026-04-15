"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Search, Plus, Music } from "lucide-react"
import { Song } from "@/lib/data-structures"

interface SearchModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddSong: (song: Song) => void
}

interface ITunesResult {
  trackId: number
  trackName: string
  artistName: string
  collectionName: string
  artworkUrl100: string
  trackTimeMillis: number
}

export function SearchModal({ open, onOpenChange, onAddSong }: SearchModalProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<ITunesResult[]>([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const searchItunes = async () => {
    if (!query.trim()) return
    
    setLoading(true)
    setSearched(true)
    
    try {
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=10`
      )
      const data = await response.json()
      setResults(data.results || [])
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = (item: ITunesResult) => {
    const song: Song = {
      id: `${item.trackId}-${Date.now()}`,
      name: item.trackName,
      artist: item.artistName,
      album: item.collectionName,
      artworkUrl: item.artworkUrl100?.replace("100x100", "200x200"),
      duration: item.trackTimeMillis
    }
    onAddSong(song)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      searchItunes()
    }
  }

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-foreground">Buscar Músicas</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Pesquise na API do iTunes e adicione músicas à sua playlist
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2">
          <Input
            placeholder="Buscar por artista ou música..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-input border-border"
          />
          <Button onClick={searchItunes} disabled={loading}>
            {loading ? <Spinner className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </Button>
        </div>

        <div className="max-h-80 overflow-y-auto space-y-2">
          {loading && (
            <div className="flex items-center justify-center py-8">
              <Spinner className="h-6 w-6 text-primary" />
            </div>
          )}

          {!loading && searched && results.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Nenhum resultado encontrado
            </div>
          )}

          {!loading && results.map((item) => (
            <div
              key={item.trackId}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            >
              {item.artworkUrl100 ? (
                <img
                  src={item.artworkUrl100}
                  alt={`Capa de ${item.collectionName}`}
                  className="w-12 h-12 rounded object-cover"
                />
              ) : (
                <div className="w-12 h-12 rounded bg-secondary flex items-center justify-center">
                  <Music className="h-5 w-5 text-muted-foreground" />
                </div>
              )}
              
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate text-sm text-foreground">{item.trackName}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {item.artistName} • {formatDuration(item.trackTimeMillis)}
                </p>
              </div>

              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleAdd(item)}
                className="shrink-0"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>

        {!searched && !loading && (
          <div className="text-center py-4 text-muted-foreground text-sm">
            Use a API do iTunes para buscar músicas reais
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
