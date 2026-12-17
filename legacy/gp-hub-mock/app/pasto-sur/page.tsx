"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Trees,
  Calendar,
  Wrench,
  MapPin,
  Clock,
  GripVertical,
  AlertTriangle,
} from "lucide-react";
import {
  mantenciones,
  maquinaria,
  ESTADO_MANTENCION_COLORS,
  ESTADO_MAQUINARIA_COLORS,
  type Mantencion,
  type EstadoMantencion,
} from "@/lib/data/pasto-sur-mock";

function KanbanColumn({
  title,
  items,
  colorClass,
}: {
  title: string;
  items: Mantencion[];
  colorClass: string;
}) {
  return (
    <div className="flex-1 min-w-[280px]">
      <div className="flex items-center gap-2 mb-3">
        <div className={`h-2.5 w-2.5 rounded-full ${colorClass}`} />
        <h3 className="text-sm font-semibold">{title}</h3>
        <Badge variant="secondary" className="text-xs ml-auto">
          {items.length}
        </Badge>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <Card
            key={item.id}
            className="group cursor-grab active:cursor-grabbing hover:shadow-md hover:border-pastosur/30 transition-all duration-200"
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-2">
                <GripVertical className="h-4 w-4 text-muted-foreground/40 mt-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex-1 min-w-0 space-y-2">
                  <p className="text-sm font-medium leading-tight">
                    {item.cliente}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {item.ubicacion}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.tipoServicio}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {new Date(item.fechaProgramada).toLocaleDateString(
                        "es-CL",
                        { day: "numeric", month: "short" }
                      )}
                    </div>
                  </div>
                  {item.notas && (
                    <p className="text-[11px] text-muted-foreground/70 bg-muted/50 rounded px-2 py-1 mt-1">
                      {item.notas}
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm border border-dashed rounded-lg">
            Sin tareas
          </div>
        )}
      </div>
    </div>
  );
}

export default function PastoSurPage() {
  const pendientes = mantenciones.filter((m) => m.estado === "Pendiente");
  const enProgreso = mantenciones.filter((m) => m.estado === "En Progreso");
  const completados = mantenciones.filter((m) => m.estado === "Completado");

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <Trees className="h-6 w-6 text-pastosur" />
          Pasto Sur — Operaciones
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Agenda de mantenciones y control de maquinaria
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 animate-fade-in delay-100">
        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="pt-5">
            <p className="text-sm text-muted-foreground">Pendientes</p>
            <p className="text-2xl font-bold text-amber-500">{pendientes.length}</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="pt-5">
            <p className="text-sm text-muted-foreground">En Progreso</p>
            <p className="text-2xl font-bold text-blue-500">{enProgreso.length}</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="pt-5">
            <p className="text-sm text-muted-foreground">Completados</p>
            <p className="text-2xl font-bold text-emerald-500">{completados.length}</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-pastosur">
          <CardContent className="pt-5">
            <p className="text-sm text-muted-foreground">Total Mes</p>
            <p className="text-2xl font-bold">{mantenciones.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="agenda" className="animate-fade-in delay-200">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="agenda" className="gap-2">
            <Calendar className="h-4 w-4" />
            Agenda
          </TabsTrigger>
          <TabsTrigger value="maquinaria" className="gap-2">
            <Wrench className="h-4 w-4" />
            Maquinaria
          </TabsTrigger>
        </TabsList>

        {/* Kanban Board */}
        <TabsContent value="agenda" className="mt-6">
          <div className="flex gap-6 overflow-x-auto pb-4">
            <KanbanColumn
              title="Pendiente"
              items={pendientes}
              colorClass="bg-amber-500"
            />
            <KanbanColumn
              title="En Progreso"
              items={enProgreso}
              colorClass="bg-blue-500"
            />
            <KanbanColumn
              title="Completado"
              items={completados}
              colorClass="bg-emerald-500"
            />
          </div>
        </TabsContent>

        {/* Maquinaria Table */}
        <TabsContent value="maquinaria" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Inventario de Maquinaria</CardTitle>
              <CardDescription>
                Control de equipos y programa de mantención preventiva
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Equipo</TableHead>
                      <TableHead className="font-semibold">Modelo</TableHead>
                      <TableHead className="font-semibold text-center">Horas de Uso</TableHead>
                      <TableHead className="font-semibold hidden sm:table-cell">Próximo Servicio</TableHead>
                      <TableHead className="font-semibold">Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {maquinaria.map((item) => {
                      const serviceDate = new Date(item.proximoServicio);
                      const today = new Date();
                      const daysUntilService = Math.ceil(
                        (serviceDate.getTime() - today.getTime()) /
                          (1000 * 60 * 60 * 24)
                      );
                      const isUrgent = daysUntilService <= 14;

                      return (
                        <TableRow
                          key={item.id}
                          className="hover:bg-muted/30 transition-colors"
                        >
                          <TableCell className="font-medium">
                            {item.nombre}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm font-mono">
                            {item.modelo}
                          </TableCell>
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                              <span className="font-medium">{item.horasUso}h</span>
                            </div>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <div className="flex items-center gap-2">
                              <span className="text-sm">
                                {serviceDate.toLocaleDateString("es-CL", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                              {isUrgent && (
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={`text-xs ${ESTADO_MAQUINARIA_COLORS[item.estado]}`}
                            >
                              {item.estado}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
