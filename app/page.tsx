"use client"

import { useState, useCallback, type KeyboardEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function PermitaMePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [generatedUrl, setGeneratedUrl] = useState("")

  const generateUrl = useCallback(() => {
    if (!searchQuery.trim()) {
      return
    }

    const encodedQuery = encodeURIComponent(searchQuery)
    const url = `${window.location.origin}/buscar?q=${encodedQuery}`
    setGeneratedUrl(url)
  }, [searchQuery])

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      generateUrl()
    }
  }, [generateUrl])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl mx-auto text-center space-y-8">
        {/* Title with Google Logo */}
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl text-foreground font-normal flex flex-wrap items-center justify-center gap-2">
            <span>Permita-me usar o</span>
            <span className="inline-flex items-baseline gap-0">
              <span className="text-[#4285F4] font-bold text-4xl md:text-5xl">G</span>
              <span className="text-[#EA4335] font-bold text-4xl md:text-5xl">o</span>
              <span className="text-[#FBBC04] font-bold text-4xl md:text-5xl">o</span>
              <span className="text-[#4285F4] font-bold text-4xl md:text-5xl">g</span>
              <span className="text-[#34A853] font-bold text-4xl md:text-5xl">l</span>
              <span className="text-[#EA4335] font-bold text-4xl md:text-5xl">e</span>
            </span>
            <span>para você</span>
          </h1>

          {/* Search Box */}
          <div className="space-y-4">
            <Input
              type="text"
              placeholder=""
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-12 text-base border-2 border-foreground/20 rounded hover:shadow-md transition-shadow"
            />

            <div className="flex items-center justify-center gap-3">
              <Button
                onClick={generateUrl}
                variant="outline"
                className="bg-muted hover:bg-muted/80 border border-border text-foreground text-sm h-9 px-4"
              >
                Pesquisa Google
              </Button>
              <Button
                variant="outline"
                className="bg-muted hover:bg-muted/80 border border-border text-foreground text-sm h-9 px-4"
              >
                Estou com sorte
              </Button>
            </div>
          </div>

          {/* Instruction Text */}
          <p className="text-muted-foreground text-base md:text-lg">
            Digite o que seu amigo preguiçoso quer saber e clique em Pesquisa Google
          </p>
        </div>

        {/* Generated URL Display */}
        {generatedUrl && (
          <div className="mt-12 p-6 bg-accent/5 rounded-lg border border-border/30">
            <p className="text-sm text-muted-foreground mb-3">Seu link personalizado:</p>
            <div className="flex gap-2 mb-4">
              <Input
                type="text"
                value={generatedUrl}
                readOnly
                className="font-mono text-sm bg-background"
                onClick={(e) => e.currentTarget.select()}
              />
              <Button
                onClick={() => {
                  navigator.clipboard.writeText(generatedUrl)
                }}
                variant="outline"
                size="sm"
              >
                Copiar
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Envie o link personalizado para aquele seu amigo mala que acha mais conveniente te encher o saco do que
              procurar ele mesmo.
            </p>
          </div>
        )}

        {/* Bottom Instruction */}
        {!generatedUrl && (
          <div className="mt-16 text-sm text-muted-foreground max-w-xl mx-auto">
            Envie o link personalizado para aquele seu amigo mala que acha mais conveniente te encher o saco do que
            procurar ele mesmo.
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-16 pb-4">
        <p className="text-xs text-muted-foreground text-center">
          © Permita.me - Este site não tem nenhuma ligação com o Google, uma marca registrada de Google Inc.
        </p>
      </footer>
    </div>
  )
}
