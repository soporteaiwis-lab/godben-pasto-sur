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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  ExternalLink,
  Building2,
  Users,
  Filter,
} from "lucide-react";
import {
  leads as initialLeads,
  ETAPA_COLORS,
  type Lead,
  type EtapaEmbudo,
} from "@/lib/data/godben-mock";

const etapas: EtapaEmbudo[] = [
  "Prospecto",
  "Contactado",
  "Visita Agendada",
  "Negociación",
  "Reservado",
  "Vendido",
];

export default function GodbenPage() {
  const [leadsData, setLeadsData] = React.useState<Lead[]>(initialLeads);
  const [search, setSearch] = React.useState("");
  const [filterEtapa, setFilterEtapa] = React.useState<string>("all");
  const [dialogOpen, setDialogOpen] = React.useState(false);

  // New lead form state
  const [newLead, setNewLead] = React.useState({
    nombre: "",
    email: "",
    telefono: "",
    loteInteres: "",
    proyecto: "Chaignal Etapa 2",
    etapa: "Prospecto" as EtapaEmbudo,
    driveLink: "",
  });

  const filteredLeads = leadsData.filter((lead) => {
    const matchesSearch =
      lead.nombre.toLowerCase().includes(search.toLowerCase()) ||
      lead.loteInteres.toLowerCase().includes(search.toLowerCase()) ||
      lead.proyecto.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filterEtapa === "all" || lead.etapa === filterEtapa;
    return matchesSearch && matchesFilter;
  });

  const handleAddLead = () => {
    const lead: Lead = {
      id: `L${String(leadsData.length + 1).padStart(3, "0")}`,
      ...newLead,
      fechaContacto: new Date().toISOString().split("T")[0],
    };
    setLeadsData([lead, ...leadsData]);
    setNewLead({
      nombre: "",
      email: "",
      telefono: "",
      loteInteres: "",
      proyecto: "Chaignal Etapa 2",
      etapa: "Prospecto",
      driveLink: "",
    });
    setDialogOpen(false);
  };

  // Stats
  const totalLeads = leadsData.length;
  const vendidos = leadsData.filter((l) => l.etapa === "Vendido").length;
  const enNegociacion = leadsData.filter(
    (l) => l.etapa === "Negociación" || l.etapa === "Reservado"
  ).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Building2 className="h-6 w-6 text-godben" />
            Godben — Inmobiliaria
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Gestión de leads, parcelas y embudo de ventas
          </p>
        </div>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-godben hover:bg-godben/90 text-godben-foreground shadow-lg shadow-godben/20">
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Lead
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Nuevo Lead</DialogTitle>
              <DialogDescription>
                Agrega un nuevo prospecto al embudo de ventas de Godben.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Nombre</label>
                  <Input
                    placeholder="Nombre completo"
                    value={newLead.nombre}
                    onChange={(e) =>
                      setNewLead({ ...newLead, nombre: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Teléfono</label>
                  <Input
                    placeholder="+56 9 XXXX XXXX"
                    value={newLead.telefono}
                    onChange={(e) =>
                      setNewLead({ ...newLead, telefono: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input
                  placeholder="email@ejemplo.cl"
                  type="email"
                  value={newLead.email}
                  onChange={(e) =>
                    setNewLead({ ...newLead, email: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Lote de Interés</label>
                  <Input
                    placeholder="Ej: Lote A-05"
                    value={newLead.loteInteres}
                    onChange={(e) =>
                      setNewLead({ ...newLead, loteInteres: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Proyecto</label>
                  <Select
                    value={newLead.proyecto}
                    onValueChange={(v) =>
                      setNewLead({ ...newLead, proyecto: v })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Chaignal Etapa 1">Chaignal Etapa 1</SelectItem>
                      <SelectItem value="Chaignal Etapa 2">Chaignal Etapa 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Link Carpeta Drive</label>
                <Input
                  placeholder="https://drive.google.com/..."
                  value={newLead.driveLink}
                  onChange={(e) =>
                    setNewLead({ ...newLead, driveLink: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancelar</Button>
              </DialogClose>
              <Button
                onClick={handleAddLead}
                disabled={!newLead.nombre || !newLead.loteInteres}
                className="bg-godben hover:bg-godben/90 text-godben-foreground"
              >
                Agregar Lead
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in delay-100">
        <Card className="border-l-4 border-l-godben">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-2xl font-bold">{totalLeads}</p>
              </div>
              <Users className="h-8 w-8 text-godben/30" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Vendidos</p>
                <p className="text-2xl font-bold text-emerald-500">{vendidos}</p>
              </div>
              <div className="text-2xl">🎉</div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="pt-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En Negociación</p>
                <p className="text-2xl font-bold text-purple-500">{enNegociacion}</p>
              </div>
              <div className="text-2xl">🤝</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="animate-fade-in delay-200">
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-base">Leads & Parcelas</CardTitle>
              <CardDescription>
                Parcelación Chaignal — Etapa 1 y Etapa 2
              </CardDescription>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, lote…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={filterEtapa}
                onValueChange={setFilterEtapa}
              >
                <SelectTrigger className="w-[160px]">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filtrar etapa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las etapas</SelectItem>
                  {etapas.map((e) => (
                    <SelectItem key={e} value={e}>
                      {e}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Nombre</TableHead>
                  <TableHead className="font-semibold hidden md:table-cell">Email</TableHead>
                  <TableHead className="font-semibold hidden sm:table-cell">Teléfono</TableHead>
                  <TableHead className="font-semibold">Lote</TableHead>
                  <TableHead className="font-semibold hidden lg:table-cell">Proyecto</TableHead>
                  <TableHead className="font-semibold">Etapa</TableHead>
                  <TableHead className="font-semibold text-center">Drive</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow
                    key={lead.id}
                    className="group hover:bg-muted/30 transition-colors"
                  >
                    <TableCell className="font-medium">{lead.nombre}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                      {lead.email}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">
                      {lead.telefono}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      {lead.loteInteres}
                    </TableCell>
                    <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                      {lead.proyecto}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${ETAPA_COLORS[lead.etapa]}`}
                      >
                        {lead.etapa}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <a
                        href={lead.driveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center h-8 w-8 rounded-md hover:bg-godben/10 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 text-godben" />
                      </a>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredLeads.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                      No se encontraron leads con esos filtros.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Mostrando {filteredLeads.length} de {leadsData.length} leads
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
