"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, X, Music } from "lucide-react"
import { Song, OperationResult } from "@/lib/data-structures"

interface PlaylistSearchProps {
  onSearch: (query: string) => OperationResult<Song[]>
}

export function PlaylistSearch({ onSearch }: PlaylistSearchProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Song[] | null>(null)
  const [searchSteps, setSearchSteps] = useState<number | null>(null)

  const handleSearch = () => {
    if (!query.trim()) {
      setResults(null)
      setSearchSteps(null)
      return
    }
    
    const result = onSearch(query)
    setResults(result.data || [])
    setSearchSteps(result.steps)
  }

  const clearSearch = () => {
    setQuery("")
    setResults(null)
    setSearchSteps(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            placeholder="Buscar na playlist..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-input border-border pr-8"
          />
          {query && (
            <button
              onClick={clearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button onClick={handleSearch} variant="secondary">
          <Search className="h-4 w-4" />
        </Button>
      </div>

      {results !== null && (
        <Card className="bg-secondary/30 border-border">
          <CardContent className="p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">
                {results.length} resultado(s) encontrado(s)
              </span>
              {searchSteps !== null && (
                <span className="text-xs font-mono text-primary">
                  {searchSteps} passos
                </span>
              )}
            </div>
            
            {results.length > 0 ? (
              <div className="space-y-1">
                {results.map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-2 p-2 rounded bg-card/50"
                  >
                    {song.artworkUrl ? (
                      <img
                        src={song.artworkUrl}
                        alt={`Capa de ${song.album || song.name}`}
                        className="w-8 h-8 rounded"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded bg-secondary flex items-center justify-center">
                        <Music className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate text-foreground">{song.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-2">
                Nenhuma música encontrada
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
