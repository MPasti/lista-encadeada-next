// Tipos
export interface Song {
  id: string
  name: string
  artist: string
  album?: string
  artworkUrl?: string
  duration?: number
}

export interface OperationResult<T> {
  success: boolean
  data?: T
  steps: number
  operations: string[]
}

//vetor
export class ArrayPlaylist {
  private songs: Song[] = []

  getSongs(): Song[] {
    return [...this.songs]
  }

  // Adicionar música no final - O(1)
  add(song: Song): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Iniciando inserção de "${song.name}"`)
    steps++

    this.songs.push(song)
    operations.push(`Música adicionada na posição ${this.songs.length - 1}`)
    steps++

    return { success: true, data: song, steps, operations }
  }

  // Adicionar em posição específica - O(n)
  addAt(song: Song, index: number): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Iniciando inserção de "${song.name}" na posição ${index}`)
    steps++

    if (index < 0 || index > this.songs.length) {
      operations.push(`Erro: índice ${index} inválido`)
      return { success: false, steps, operations }
    }

    // Deslocar elementos para a direita
    const elementsToShift = this.songs.length - index
    operations.push(`Necessário deslocar ${elementsToShift} elementos para a direita`)
    
    for (let i = this.songs.length; i > index; i--) {
      this.songs[i] = this.songs[i - 1]
      steps++
      operations.push(`Movendo elemento da posição ${i - 1} para ${i}`)
    }

    this.songs[index] = song
    steps++
    operations.push(`Música inserida na posição ${index}`)

    return { success: true, data: song, steps, operations }
  }

  // Remover por ID - O(n)
  remove(id: string): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Buscando música com ID "${id}"`)

    let foundIndex = -1
    for (let i = 0; i < this.songs.length; i++) {
      steps++
      operations.push(`Verificando posição ${i}`)
      if (this.songs[i].id === id) {
        foundIndex = i
        operations.push(`Música encontrada na posição ${i}`)
        break
      }
    }

    if (foundIndex === -1) {
      operations.push(`Música não encontrada`)
      return { success: false, steps, operations }
    }

    const removed = this.songs[foundIndex]

    // Deslocar elementos para a esquerda
    operations.push(`Deslocando elementos para a esquerda`)
    for (let i = foundIndex; i < this.songs.length - 1; i++) {
      this.songs[i] = this.songs[i + 1]
      steps++
      operations.push(`Movendo elemento da posição ${i + 1} para ${i}`)
    }

    this.songs.pop()
    steps++
    operations.push(`Remoção concluída`)

    return { success: true, data: removed, steps, operations }
  }

  // Buscar por nome - O(n)
  search(query: string): OperationResult<Song[]> {
    const operations: string[] = []
    let steps = 0
    const results: Song[] = []
    const queryLower = query.toLowerCase()

    operations.push(`Iniciando busca por "${query}"`)

    for (let i = 0; i < this.songs.length; i++) {
      steps++
      operations.push(`Comparando com "${this.songs[i].name}"`)
      if (this.songs[i].name.toLowerCase().includes(queryLower) ||
          this.songs[i].artist.toLowerCase().includes(queryLower)) {
        results.push(this.songs[i])
        operations.push(`Match encontrado!`)
      }
    }

    operations.push(`Busca concluída: ${results.length} resultado(s)`)
    return { success: true, data: results, steps, operations }
  }

  // Mover música - O(n)
  move(fromIndex: number, toIndex: number): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Movendo música da posição ${fromIndex} para ${toIndex}`)
    steps++

    if (fromIndex < 0 || fromIndex >= this.songs.length ||
        toIndex < 0 || toIndex >= this.songs.length) {
      operations.push(`Erro: índice inválido`)
      return { success: false, steps, operations }
    }

    const song = this.songs[fromIndex]
    
    // Remove da posição original
    operations.push(`Removendo da posição ${fromIndex}`)
    for (let i = fromIndex; i < this.songs.length - 1; i++) {
      this.songs[i] = this.songs[i + 1]
      steps++
    }
    this.songs.pop()

    // Insere na nova posição
    operations.push(`Inserindo na posição ${toIndex}`)
    for (let i = this.songs.length; i > toIndex; i--) {
      this.songs[i] = this.songs[i - 1]
      steps++
    }
    this.songs[toIndex] = song
    steps++

    operations.push(`Movimento concluído`)
    return { success: true, data: song, steps, operations }
  }

  clear(): void {
    this.songs = []
  }

  size(): number {
    return this.songs.length
  }
}

//lista encadeada
class Node {
  song: Song
  next: Node | null = null

  constructor(song: Song) {
    this.song = song
  }
}

export class LinkedListPlaylist {
  private head: Node | null = null
  private tail: Node | null = null
  private length: number = 0

  getSongs(): Song[] {
    const songs: Song[] = []
    let current = this.head
    while (current) {
      songs.push(current.song)
      current = current.next
    }
    return songs
  }

  // Adicionar música no final - O(1) com tail pointer
  add(song: Song): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Criando novo nó para "${song.name}"`)
    steps++

    const newNode = new Node(song)

    if (!this.head) {
      this.head = newNode
      this.tail = newNode
      operations.push(`Lista vazia - novo nó é head e tail`)
    } else {
      this.tail!.next = newNode
      this.tail = newNode
      operations.push(`Conectando novo nó ao tail existente`)
    }
    steps++

    this.length++
    operations.push(`Tamanho da lista: ${this.length}`)

    return { success: true, data: song, steps, operations }
  }

  // Adicionar em posição específica - O(n)
  addAt(song: Song, index: number): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Iniciando inserção de "${song.name}" na posição ${index}`)
    steps++

    if (index < 0 || index > this.length) {
      operations.push(`Erro: índice ${index} inválido`)
      return { success: false, steps, operations }
    }

    const newNode = new Node(song)
    steps++

    if (index === 0) {
      newNode.next = this.head
      this.head = newNode
      if (!this.tail) this.tail = newNode
      operations.push(`Inserido como nova head`)
    } else {
      let current = this.head
      operations.push(`Percorrendo lista até posição ${index - 1}`)
      
      for (let i = 0; i < index - 1; i++) {
        current = current!.next
        steps++
        operations.push(`Visitando nó ${i}`)
      }

      newNode.next = current!.next
      current!.next = newNode
      if (!newNode.next) this.tail = newNode
      steps++
      operations.push(`Nó inserido após posição ${index - 1}`)
    }

    this.length++
    return { success: true, data: song, steps, operations }
  }

  // Remover por ID - O(n)
  remove(id: string): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Buscando música com ID "${id}"`)

    if (!this.head) {
      operations.push(`Lista vazia`)
      return { success: false, steps, operations }
    }

    // Se é o primeiro elemento
    steps++
    operations.push(`Verificando head`)
    if (this.head.song.id === id) {
      const removed = this.head.song
      this.head = this.head.next
      if (!this.head) this.tail = null
      this.length--
      operations.push(`Música removida da head`)
      return { success: true, data: removed, steps, operations }
    }

    // Buscar no resto da lista
    let current = this.head
    let position = 0
    while (current.next) {
      steps++
      position++
      operations.push(`Verificando nó na posição ${position}`)
      
      if (current.next.song.id === id) {
        const removed = current.next.song
        current.next = current.next.next
        if (!current.next) this.tail = current
        this.length--
        operations.push(`Música encontrada e removida - atualizando ponteiros`)
        return { success: true, data: removed, steps, operations }
      }
      current = current.next
    }

    operations.push(`Música não encontrada`)
    return { success: false, steps, operations }
  }

  // Buscar por nome - O(n)
  search(query: string): OperationResult<Song[]> {
    const operations: string[] = []
    let steps = 0
    const results: Song[] = []
    const queryLower = query.toLowerCase()

    operations.push(`Iniciando busca por "${query}"`)

    let current = this.head
    let position = 0
    while (current) {
      steps++
      operations.push(`Visitando nó ${position}: "${current.song.name}"`)
      
      if (current.song.name.toLowerCase().includes(queryLower) ||
          current.song.artist.toLowerCase().includes(queryLower)) {
        results.push(current.song)
        operations.push(`Match encontrado!`)
      }
      current = current.next
      position++
    }

    operations.push(`Busca concluída: ${results.length} resultado(s)`)
    return { success: true, data: results, steps, operations }
  }

  // Mover música - O(n)
  move(fromIndex: number, toIndex: number): OperationResult<Song> {
    const operations: string[] = []
    let steps = 0

    operations.push(`Movendo música da posição ${fromIndex} para ${toIndex}`)
    steps++

    if (fromIndex < 0 || fromIndex >= this.length ||
        toIndex < 0 || toIndex >= this.length) {
      operations.push(`Erro: índice inválido`)
      return { success: false, steps, operations }
    }

    // Encontrar e remover o nó da posição original
    let removedSong: Song | null = null

    if (fromIndex === 0) {
      removedSong = this.head!.song
      this.head = this.head!.next
      if (!this.head) this.tail = null
      steps++
      operations.push(`Removido da head`)
    } else {
      let prev = this.head
      for (let i = 0; i < fromIndex - 1; i++) {
        prev = prev!.next
        steps++
        operations.push(`Navegando para posição ${i + 1}`)
      }
      removedSong = prev!.next!.song
      prev!.next = prev!.next!.next
      if (!prev!.next) this.tail = prev
      steps++
      operations.push(`Nó removido, ponteiros atualizados`)
    }

    this.length--

    // Inserir na nova posição
    const newNode = new Node(removedSong!)
    const actualToIndex = toIndex > fromIndex ? toIndex : toIndex

    if (actualToIndex === 0) {
      newNode.next = this.head
      this.head = newNode
      if (!this.tail) this.tail = newNode
      steps++
      operations.push(`Inserido como nova head`)
    } else {
      let prev = this.head
      for (let i = 0; i < actualToIndex - 1 && prev; i++) {
        prev = prev!.next
        steps++
        operations.push(`Navegando para posição de inserção ${i + 1}`)
      }
      if (prev) {
        newNode.next = prev.next
        prev.next = newNode
        if (!newNode.next) this.tail = newNode
        steps++
        operations.push(`Nó inserido na nova posição`)
      }
    }

    this.length++
    operations.push(`Movimento concluído`)
    return { success: true, data: removedSong!, steps, operations }
  }

  clear(): void {
    this.head = null
    this.tail = null
    this.length = 0
  }

  size(): number {
    return this.length
  }
}
