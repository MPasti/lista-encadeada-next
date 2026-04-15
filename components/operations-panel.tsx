"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { OperationResult } from "@/lib/data-structures"
import { PlaylistStats, DataStructureType } from "@/hooks/use-playlist"
import { Activity, Footprints, History } from "lucide-react"

interface OperationsPanelProps {
  lastResult: OperationResult<unknown> | null
  stats: PlaylistStats
  currentStructure: DataStructureType
}

export function OperationsPanel({ lastResult, stats, currentStructure }: OperationsPanelProps) {
  return (
    <div className="space-y-4">
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium flex items-center gap-2 text-foreground">
            <Activity className="h-4 w-4 text-primary" />
            Estatísticas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Estrutura atual</span>
            <Badge variant="secondary" className="font-mono">
              {currentStructure === "array" ? "Vetor" : "Lista Encadeada"}
            </Badge>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Total de operações</span>
            <span className="font-mono text-primary">{stats.totalOperations}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Passos na última operação</span>
            <span className="font-mono text-primary">{stats.lastOperationSteps}</span>
          </div>
        </CardContent>
      </Card>

      {lastResult && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-foreground">
              <Footprints className="h-4 w-4 text-accent" />
              Passos da Última Operação
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {lastResult.operations.map((op, i) => (
                <div
                  key={i}
                  className="text-xs py-1 px-2 rounded bg-secondary/50 font-mono text-muted-foreground"
                >
                  <span className="text-primary mr-2">{i + 1}.</span>
                  {op}
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total de passos:</span>
              <Badge className="bg-primary text-primary-foreground font-mono">
                {lastResult.steps}
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {stats.operationHistory.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2 text-foreground">
              <History className="h-4 w-4 text-chart-2" />
              Histórico Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1.5">
              {stats.operationHistory.slice().reverse().map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between text-xs py-1"
                >
                  <span className="text-muted-foreground">{item.type}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs py-0">
                      {item.structure === "array" ? "V" : "L"}
                    </Badge>
                    <span className="font-mono text-primary">{item.steps} passos</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
