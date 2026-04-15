"use client"

import { useState } from "react"
import { usePlaylist } from "@/hooks/use-playlist"
import { SongList } from "@/components/song-list"
import { OperationsPanel } from "@/components/operations-panel"
import { SearchModal } from "@/components/search-modal"
import { ManualAddModal } from "@/components/manual-add-modal"
import { PlaylistSearch } from "@/components/playlist-search"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Plus, 
  Search, 
  Trash2, 
  ListMusic,
  Zap,
  Link2
} from "lucide-react"
import { Song } from "@/lib/data-structures"

export default function PlaylistManager() {
  const {
    songs,
    currentStructure,
    lastResult,
    stats,
    addSong,
    removeSong,
    searchSongs,
    moveSong,
    switchStructure,
    clearPlaylist,
    playlistSize
  } = usePlaylist()

  const [searchModalOpen, setSearchModalOpen] = useState(false)
  const [manualModalOpen, setManualModalOpen] = useState(false)

  const handleAddSong = (song: Song) => {
    addSong(song)
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <ListMusic className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Songlist</h1>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono">
                {playlistSize} {playlistSize === 1 ? "música" : "músicas"}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-4">
            <Card className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <label className="text-sm text-muted-foreground mb-2 block">
                      Estrutura de Dados
                    </label>
                    <Tabs 
                      value={currentStructure} 
                      onValueChange={(v) => switchStructure(v as "array" | "linkedlist")}
                    >
                      <TabsList className="w-full bg-secondary">
                        <TabsTrigger value="array" className="flex-1 gap-2">
                          <Zap className="h-4 w-4" />
                          Vetor
                        </TabsTrigger>
                        <TabsTrigger value="linkedlist" className="flex-1 gap-2">
                          <Link2 className="h-4 w-4" />
                          Lista Encadeada
                        </TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>

                  {}
                  <div className="flex gap-2 items-end">
                    <Button onClick={() => setSearchModalOpen(true)} className="gap-2">
                      <Search className="h-4 w-4" />
                      Buscar API
                    </Button>
                    <Button onClick={() => setManualModalOpen(true)} variant="secondary" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Manual
                    </Button>
                    {playlistSize > 0 && (
                      <Button onClick={clearPlaylist} variant="outline" className="gap-2 text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {playlistSize > 0 && (
              <PlaylistSearch onSearch={searchSongs} />
            )}

            <Card className="bg-card border-border">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-medium flex items-center justify-between text-foreground">
                  <span>Playlist</span>
                  <span className="text-xs font-normal text-muted-foreground">
                    Arraste para reordenar
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SongList 
                  songs={songs} 
                  onRemove={removeSong} 
                  onMove={moveSong}
                />
              </CardContent>
            </Card>
          </div>

          <aside className="space-y-4">
            <OperationsPanel 
              lastResult={lastResult}
              stats={stats}
              currentStructure={currentStructure}
            />
          </aside>
        </div>
      </div>

      <SearchModal 
        open={searchModalOpen}
        onOpenChange={setSearchModalOpen}
        onAddSong={handleAddSong}
      />
      <ManualAddModal
        open={manualModalOpen}
        onOpenChange={setManualModalOpen}
        onAddSong={handleAddSong}
      />
    </main>
  )
}
