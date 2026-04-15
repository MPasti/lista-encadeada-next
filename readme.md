1.  A playlist foi representada com ambos, alterando a partir do switch o modelo de representação e mantendo o vetor.
2.  Foram implementados o arrastar e mover, integração com API de músicas, a comparação dos vatores e a contagem de cada operação. Além da adição e remoção dos itens.
3.  A dificuldade foi vista mais na hora de conseguir implementar as duas listas em paralelo e implementar o drag n drop de maneira que integrasse perfeitamente com o vetor.
4.  O array é uma estrutura simples e eficiente, que permite acesso rápido aos elementos por índice, sendo ideal para operações de leitura e percursos sequenciais. No entanto, apresenta limitações quando há necessidade de inserções ou remoções no meio da estrutura, pois exige o deslocamento dos demais elementos, o que impacta o desempenho.
    Já a lista encadeada é composta por nós conectados por ponteiros, o que permite inserções e remoções mais eficientes, sem a necessidade de deslocamento de elementos. Por outro lado, seu acesso é mais lento, pois depende de percorrer a estrutura desde o início, além de possuir maior complexidade de implementação e uso de memória adicional. Melhor para muitas mudanças como na playlist. Só que usa mais memória.

| Operação    | Array        | Linked List     |
| ----------- | ------------ | --------------- |
| Add no fim  | O(1)         | O(1)            |
| Add no meio | O(n) (shift) | O(n) (percurso) |
| Remover     | O(n) (shift) | O(n) (ponteiro) |
| Buscar      | O(n)         | O(n)            |
| Mover       | O(n) pesado  | O(n) leve       |
