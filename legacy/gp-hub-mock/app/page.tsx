"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Trees,
  ListChecks,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Plus,
  CalendarPlus,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { getFinancialSummary } from "@/lib/data/finanzas-mock";
import { leads } from "@/lib/data/godben-mock";
import { mantenciones } from "@/lib/data/pasto-sur-mock";

function formatCLP(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

const recentActivity = [
  { id: 1, text: "Venta cerrada: Lote C-15 (Chaignal E2)", time: "Hace 3 días", type: "godben" as const },
  { id: 2, text: "Mantención completada: Fundo San Martín", time: "Hace 3 días", type: "pastosur" as const },
  { id: 3, text: "Nuevo lead: Camila Herrera — Lote B-14", time: "Hace 3 días", type: "godben" as const },
  { id: 4, text: "Cotización aprobada: Condominio El Bosque", time: "Hace 16 días", type: "pastosur" as const },
  { id: 5, text: "Desmalezado en progreso: Parcela La Cascada", time: "Hoy", type: "pastosur" as const },
];

export default function DashboardPage() {
  const godbenFinance = getFinancialSummary("Godben");
  const pastoSurFinance = getFinancialSummary("Pasto Sur");
  const pendingTasks = mantenciones.filter((m) => m.estado !== "Completado").length;
  const newLeads = leads.filter((l) => l.etapa === "Prospecto").length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome */}
      <div className="animate-fade-in">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Bienvenido a <span className="bg-gradient-to-r from-godben to-pastosur bg-clip-text text-transparent">GP Hub</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Vista general de tus operaciones · {new Date().toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Ingresos Godben */}
        <Card className="animate-fade-in delay-100 group hover:shadow-lg hover:shadow-godben/5 transition-all duration-300 border-l-4 border-l-godben">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ingresos Godben
            </CardTitle>
            <Building2 className="h-4 w-4 text-godben" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCLP(godbenFinance.ingresos)}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span className="text-xs text-emerald-500 font-medium">+12.5%</span>
              <span className="text-xs text-muted-foreground">vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        {/* Ingresos Pasto Sur */}
        <Card className="animate-fade-in delay-200 group hover:shadow-lg hover:shadow-pastosur/5 transition-all duration-300 border-l-4 border-l-pastosur">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ingresos Pasto Sur
            </CardTitle>
            <Trees className="h-4 w-4 text-pastosur" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCLP(pastoSurFinance.ingresos)}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span className="text-xs text-emerald-500 font-medium">+8.3%</span>
              <span className="text-xs text-muted-foreground">vs mes anterior</span>
            </div>
          </CardContent>
        </Card>

        {/* Tareas Pendientes */}
        <Card className="animate-fade-in delay-300 group hover:shadow-lg transition-all duration-300 border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tareas Pendientes
            </CardTitle>
            <ListChecks className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingTasks}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingDown className="h-3 w-3 text-amber-500" />
              <span className="text-xs text-amber-500 font-medium">{pendingTasks} activas</span>
              <span className="text-xs text-muted-foreground">esta semana</span>
            </div>
          </CardContent>
        </Card>

        {/* Leads Nuevos */}
        <Card className="animate-fade-in delay-400 group hover:shadow-lg transition-all duration-300 border-l-4 border-l-violet-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Leads Nuevos
            </CardTitle>
            <Users className="h-4 w-4 text-violet-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{newLeads}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="h-3 w-3 text-emerald-500" />
              <span className="text-xs text-emerald-500 font-medium">+{newLeads}</span>
              <span className="text-xs text-muted-foreground">este mes</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card className="animate-fade-in delay-200">
          <CardHeader>
            <CardTitle className="text-base">Acciones Rápidas</CardTitle>
            <CardDescription>
              Accesos directos a las tareas más frecuentes
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/godben">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-11 hover:bg-godben/10 hover:border-godben/30 transition-colors"
              >
                <Plus className="h-4 w-4 text-godben" />
                Nuevo Lead
              </Button>
            </Link>
            <Link href="/finanzas">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-11 hover:bg-pastosur/10 hover:border-pastosur/30 transition-colors"
              >
                <FileText className="h-4 w-4 text-pastosur" />
                Nueva Cotización
              </Button>
            </Link>
            <Link href="/pasto-sur">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-11 hover:bg-amber-500/10 hover:border-amber-500/30 transition-colors"
              >
                <CalendarPlus className="h-4 w-4 text-amber-500" />
                Agendar Mantención
              </Button>
            </Link>
            <Link href="/cerebro-ia">
              <Button
                variant="outline"
                className="w-full justify-start gap-3 h-11 hover:bg-violet-500/10 hover:border-violet-500/30 transition-colors"
              >
                <Building2 className="h-4 w-4 text-violet-500" />
                Consultar Cerebro IA
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2 animate-fade-in delay-300">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Actividad Reciente</CardTitle>
              <CardDescription>
                Últimos movimientos en tus empresas
              </CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs">
              Ver todo <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 group"
                >
                  <div
                    className={`mt-1 h-2 w-2 rounded-full shrink-0 ${
                      item.type === "godben" ? "bg-godben" : "bg-pastosur"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug">
                      {item.text}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.time}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] shrink-0 ${
                      item.type === "godben"
                        ? "bg-godben/10 text-godben"
                        : "bg-pastosur/10 text-pastosur"
                    }`}
                  >
                    {item.type === "godben" ? "Godben" : "Pasto Sur"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Mini Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in delay-400">
        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-godben to-godben/50" />
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Building2 className="h-4 w-4 text-godben" />
              Resumen Godben
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Ingresos</p>
              <p className="text-sm font-bold text-emerald-500">{formatCLP(godbenFinance.ingresos)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Egresos</p>
              <p className="text-sm font-bold text-red-500">{formatCLP(godbenFinance.egresos)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Saldo</p>
              <p className="text-sm font-bold">{formatCLP(godbenFinance.saldo)}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden">
          <div className="h-1 bg-gradient-to-r from-pastosur to-pastosur/50" />
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Trees className="h-4 w-4 text-pastosur" />
              Resumen Pasto Sur
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Ingresos</p>
              <p className="text-sm font-bold text-emerald-500">{formatCLP(pastoSurFinance.ingresos)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Egresos</p>
              <p className="text-sm font-bold text-red-500">{formatCLP(pastoSurFinance.egresos)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Saldo</p>
              <p className="text-sm font-bold">{formatCLP(pastoSurFinance.saldo)}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
