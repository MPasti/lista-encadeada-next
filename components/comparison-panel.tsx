"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GitCompare, Zap, Link2 } from "lucide-react"

export function ComparisonPanel() {
  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center gap-2 text-foreground">
          <GitCompare className="h-4 w-4 text-chart-2" />
          Vetor vs Lista Encadeada
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-chart-4" />
            <span className="font-medium text-sm text-foreground">Vetor (Array)</span>
          </div>
          <div className="text-xs space-y-1 text-muted-foreground pl-6">
            <p><span className="text-primary">Acesso:</span> O(1) - Direto por índice</p>
            <p><span className="text-primary">Inserção no fim:</span> O(1) amortizado</p>
            <p><span className="text-primary">Inserção no meio:</span> O(n) - Desloca elementos</p>
            <p><span className="text-primary">Remoção:</span> O(n) - Desloca elementos</p>
            <p><span className="text-primary">Busca:</span> O(n) - Sequencial</p>
          </div>
        </div>

        <div className="border-t border-border" />

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Link2 className="h-4 w-4 text-accent" />
            <span className="font-medium text-sm text-foreground">Lista Encadeada</span>
          </div>
          <div className="text-xs space-y-1 text-muted-foreground pl-6">
            <p><span className="text-accent">Acesso:</span> O(n) - Percorre até o nó</p>
            <p><span className="text-accent">Inserção no fim:</span> O(1) com tail pointer</p>
            <p><span className="text-accent">Inserção no meio:</span> O(n) encontrar + O(1) inserir</p>
            <p><span className="text-accent">Remoção:</span> O(n) encontrar + O(1) remover</p>
            <p><span className="text-accent">Busca:</span> O(n) - Sequencial</p>
          </div>
        </div>

        <div className="border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">
            <strong className="text-foreground">Quando usar cada um?</strong>
          </p>
          <ul className="text-xs text-muted-foreground mt-2 space-y-1">
            <li>• <span className="text-chart-4">Vetor:</span> Acesso frequente por índice</li>
            <li>• <span className="text-accent">Lista:</span> Inserções/remoções frequentes</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
