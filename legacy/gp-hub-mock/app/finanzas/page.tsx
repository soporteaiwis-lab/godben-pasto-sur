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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  Building2,
  Trees,
  BarChart3,
} from "lucide-react";
import {
  transacciones,
  cotizaciones,
  getFinancialSummary,
  type Empresa,
} from "@/lib/data/finanzas-mock";

function formatCLP(amount: number) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(amount);
}

const COTIZACION_COLORS = {
  Pendiente: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  Aprobada: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
  Rechazada: "bg-red-500/15 text-red-700 dark:text-red-300",
};

export default function FinanzasPage() {
  const [empresaFilter, setEmpresaFilter] = React.useState<string>("all");

  const summary = getFinancialSummary(
    empresaFilter === "all" ? undefined : (empresaFilter as Empresa)
  );

  const filteredTransacciones =
    empresaFilter === "all"
      ? transacciones
      : transacciones.filter((t) => t.empresa === empresaFilter);

  const filteredCotizaciones =
    empresaFilter === "all"
      ? cotizaciones
      : cotizaciones.filter((c) => c.empresa === empresaFilter);

  const pendingCotizaciones = cotizaciones.filter(
    (c) => c.estado === "Pendiente"
  ).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Wallet className="h-6 w-6 text-primary" />
            Finanzas
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Flujo de caja unificado y seguimiento de cotizaciones
          </p>
        </div>

        {/* Empresa filter */}
        <Select value={empresaFilter} onValueChange={setEmpresaFilter}>
          <SelectTrigger className="w-[200px]">
            <BarChart3 className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filtrar empresa" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Consolidado</SelectItem>
            <SelectItem value="Godben">
              <span className="flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5" /> Godben
              </span>
            </SelectItem>
            <SelectItem value="Pasto Sur">
              <span className="flex items-center gap-2">
                <Trees className="h-3.5 w-3.5" /> Pasto Sur
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in delay-100">
        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Ingresos</p>
                <p className="text-2xl font-bold text-emerald-500">
                  {formatCLP(summary.ingresos)}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-emerald-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Egresos</p>
                <p className="text-2xl font-bold text-red-500">
                  {formatCLP(summary.egresos)}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-red-500/10 flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-primary">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Saldo</p>
                <p
                  className={`text-2xl font-bold ${
                    summary.saldo >= 0 ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {formatCLP(summary.saldo)}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Wallet className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Cotizaciones Pend.</p>
                <p className="text-2xl font-bold text-amber-500">
                  {pendingCotizaciones}
                </p>
              </div>
              <div className="h-10 w-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-amber-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs - Transactions & Cotizaciones */}
      <Tabs defaultValue="transacciones" className="animate-fade-in delay-200">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="transacciones" className="gap-2">
            <Wallet className="h-4 w-4" />
            Transacciones
          </TabsTrigger>
          <TabsTrigger value="cotizaciones" className="gap-2">
            <FileText className="h-4 w-4" />
            Cotizaciones
          </TabsTrigger>
        </TabsList>

        {/* Transactions Table */}
        <TabsContent value="transacciones" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Movimientos del Mes</CardTitle>
              <CardDescription>
                {empresaFilter === "all"
                  ? "Consolidado Godben + Pasto Sur"
                  : `Filtrado por: ${empresaFilter}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">Fecha</TableHead>
                      <TableHead className="font-semibold">Tipo</TableHead>
                      <TableHead className="font-semibold">Concepto</TableHead>
                      <TableHead className="font-semibold hidden sm:table-cell">
                        Empresa
                      </TableHead>
                      <TableHead className="font-semibold text-right">
                        Monto
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransacciones.map((t) => (
                      <TableRow
                        key={t.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(t.fecha).toLocaleDateString("es-CL", {
                            day: "numeric",
                            month: "short",
                          })}
                        </TableCell>
                        <TableCell>
                          {t.tipo === "Ingreso" ? (
                            <div className="flex items-center gap-1.5 text-emerald-500 font-medium text-sm">
                              <ArrowUpRight className="h-3.5 w-3.5" />
                              Ingreso
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 text-red-500 font-medium text-sm">
                              <ArrowDownRight className="h-3.5 w-3.5" />
                              Egreso
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-sm max-w-[300px] truncate">
                          {t.concepto}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              t.empresa === "Godben"
                                ? "bg-godben/10 text-godben"
                                : "bg-pastosur/10 text-pastosur"
                            }`}
                          >
                            {t.empresa}
                          </Badge>
                        </TableCell>
                        <TableCell
                          className={`text-right font-mono font-medium text-sm ${
                            t.tipo === "Ingreso"
                              ? "text-emerald-500"
                              : "text-red-500"
                          }`}
                        >
                          {t.tipo === "Ingreso" ? "+" : "-"}
                          {formatCLP(t.monto)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cotizaciones Table */}
        <TabsContent value="cotizaciones" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Cotizaciones</CardTitle>
                <CardDescription>
                  Seguimiento de propuestas enviadas a clientes
                </CardDescription>
              </div>
              <Button className="bg-primary hover:bg-primary/90">
                <FileText className="mr-2 h-4 w-4" />
                Nueva Cotización
              </Button>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">ID</TableHead>
                      <TableHead className="font-semibold">Cliente</TableHead>
                      <TableHead className="font-semibold hidden md:table-cell">
                        Concepto
                      </TableHead>
                      <TableHead className="font-semibold hidden sm:table-cell">
                        Empresa
                      </TableHead>
                      <TableHead className="font-semibold text-right">
                        Monto
                      </TableHead>
                      <TableHead className="font-semibold">Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCotizaciones.map((c) => (
                      <TableRow
                        key={c.id}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {c.id}
                        </TableCell>
                        <TableCell className="font-medium text-sm">
                          {c.cliente}
                        </TableCell>
                        <TableCell className="hidden md:table-cell text-sm text-muted-foreground max-w-[250px] truncate">
                          {c.concepto}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              c.empresa === "Godben"
                                ? "bg-godben/10 text-godben"
                                : "bg-pastosur/10 text-pastosur"
                            }`}
                          >
                            {c.empresa}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-mono font-medium text-sm">
                          {formatCLP(c.monto)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${COTIZACION_COLORS[c.estado]}`}
                          >
                            {c.estado}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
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
