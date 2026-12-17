"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const routeLabels: Record<string, string> = {
  "/": "Dashboard General",
  "/godben": "Godben — Inmobiliaria",
  "/pasto-sur": "Pasto Sur — Operaciones",
  "/finanzas": "Finanzas",
  "/cerebro-ia": "Cerebro IA",
};

export function Header() {
  const pathname = usePathname();
  const title = routeLabels[pathname] || "GP Hub";

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-background/80 backdrop-blur-md px-6 py-3">
      {/* Left: title */}
      <div className="pl-12 lg:pl-0">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-xs text-muted-foreground hidden sm:block">
          Godben & Pasto Sur — Panel de Control
        </p>
      </div>

      {/* Center: search */}
      <div className="hidden md:flex flex-1 max-w-md mx-4">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar clientes, parcelas, tareas…"
            className="pl-9 bg-muted/50 border-0 focus-visible:bg-background transition-colors"
          />
        </div>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-[18px] w-[18px]" />
          <Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 text-[10px] bg-destructive text-white border-0">
            3
          </Badge>
        </Button>

        <Avatar className="h-8 w-8 border-2 border-primary/20 cursor-pointer hover:border-primary/50 transition-colors">
          <AvatarFallback className="bg-gradient-to-br from-godben to-pastosur text-white text-xs font-bold">
            GP
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
