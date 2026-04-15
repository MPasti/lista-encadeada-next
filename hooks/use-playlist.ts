"use client"

import { useState, useCallback, useRef } from "react"
import { ArrayPlaylist, LinkedListPlaylist, Song, OperationResult } from "@/lib/data-structures"

export type DataStructureType = "array" | "linkedlist"

export interface PlaylistStats {
  totalOperations: number
  lastOperationSteps: number
  operationHistory: { type: string; steps: number; structure: DataStructureType }[]
}

export function usePlaylist() {
  const arrayPlaylist = useRef(new ArrayPlaylist())
  const linkedListPlaylist = useRef(new LinkedListPlaylist())
  
  const [currentStructure, setCurrentStructure] = useState<DataStructureType>("array")
  const [songs, setSongs] = useState<Song[]>([])
  const [lastResult, setLastResult] = useState<OperationResult<unknown> | null>(null)
  const [stats, setStats] = useState<PlaylistStats>({
    totalOperations: 0,
    lastOperationSteps: 0,
    operationHistory: []
  })

  const getCurrentPlaylist = useCallback(() => {
    return currentStructure === "array" ? arrayPlaylist.current : linkedListPlaylist.current
  }, [currentStructure])

  const updateStats = useCallback((operationType: string, steps: number) => {
    setStats(prev => ({
      totalOperations: prev.totalOperations + 1,
      lastOperationSteps: steps,
      operationHistory: [
        ...prev.operationHistory.slice(-9),
        { type: operationType, steps, structure: currentStructure }
      ]
    }))
  }, [currentStructure])

  const syncSongs = useCallback(() => {
    setSongs(getCurrentPlaylist().getSongs())
  }, [getCurrentPlaylist])

  const addSong = useCallback((song: Song): OperationResult<Song> => {
    const result = getCurrentPlaylist().add(song)
    setLastResult(result)
    updateStats("Adicionar", result.steps)
    syncSongs()
    return result
  }, [getCurrentPlaylist, updateStats, syncSongs])

  const addSongAt = useCallback((song: Song, index: number): OperationResult<Song> => {
    const result = getCurrentPlaylist().addAt(song, index)
    setLastResult(result)
    updateStats("Inserir em posição", result.steps)
    syncSongs()
    return result
  }, [getCurrentPlaylist, updateStats, syncSongs])

  const removeSong = useCallback((id: string): OperationResult<Song> => {
    const result = getCurrentPlaylist().remove(id)
    setLastResult(result)
    updateStats("Remover", result.steps)
    syncSongs()
    return result
  }, [getCurrentPlaylist, updateStats, syncSongs])

  const searchSongs = useCallback((query: string): OperationResult<Song[]> => {
    const result = getCurrentPlaylist().search(query)
    setLastResult(result)
    updateStats("Buscar", result.steps)
    return result
  }, [getCurrentPlaylist, updateStats])

  const moveSong = useCallback((fromIndex: number, toIndex: number): OperationResult<Song> => {
    const result = getCurrentPlaylist().move(fromIndex, toIndex)
    setLastResult(result)
    updateStats("Mover", result.steps)
    syncSongs()
    return result
  }, [getCurrentPlaylist, updateStats, syncSongs])

  const switchStructure = useCallback((structure: DataStructureType) => {
    const currentSongs = getCurrentPlaylist().getSongs()
    
    // Clear both and repopulate the new one
    arrayPlaylist.current.clear()
    linkedListPlaylist.current.clear()
    
    const newPlaylist = structure === "array" ? arrayPlaylist.current : linkedListPlaylist.current
    currentSongs.forEach(song => newPlaylist.add(song))
    
    setCurrentStructure(structure)
    setSongs(newPlaylist.getSongs())
  }, [getCurrentPlaylist])

  const clearPlaylist = useCallback(() => {
    getCurrentPlaylist().clear()
    syncSongs()
    setStats({
      totalOperations: 0,
      lastOperationSteps: 0,
      operationHistory: []
    })
  }, [getCurrentPlaylist, syncSongs])

  // Comparar performance entre estruturas
  const compareStructures = useCallback((operation: "add" | "remove" | "search", testData?: Song | string) => {
    const currentSongs = arrayPlaylist.current.getSongs()
    
    // Reset linked list to match array
    linkedListPlaylist.current.clear()
    currentSongs.forEach(song => linkedListPlaylist.current.add(song))

    let arrayResult: OperationResult<unknown>
    let linkedResult: OperationResult<unknown>

    if (operation === "add" && testData && typeof testData !== "string") {
      const testSong = { ...testData, id: `test-${Date.now()}` }
      arrayResult = arrayPlaylist.current.add(testSong)
      linkedResult = linkedListPlaylist.current.add({ ...testSong, id: `test-linked-${Date.now()}` })
      // Remove test songs
      arrayPlaylist.current.remove(testSong.id)
      linkedListPlaylist.current.remove(`test-linked-${Date.now()}`)
    } else if (operation === "search" && typeof testData === "string") {
      arrayResult = arrayPlaylist.current.search(testData)
      linkedResult = linkedListPlaylist.current.search(testData)
    } else {
      return null
    }

    return {
      array: { steps: arrayResult.steps, operations: arrayResult.operations },
      linkedList: { steps: linkedResult.steps, operations: linkedResult.operations }
    }
  }, [])

  return {
    songs,
    currentStructure,
    lastResult,
    stats,
    addSong,
    addSongAt,
    removeSong,
    searchSongs,
    moveSong,
    switchStructure,
    clearPlaylist,
    compareStructures,
    playlistSize: songs.length
  }
}
