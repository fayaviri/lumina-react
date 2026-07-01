import {
  AlertTriangle,
  Database,
  FileText,
  Users,
} from "lucide-react";
import { Avatar } from "primereact/avatar";
import { Button } from "primereact/button";
import { Tag } from "primereact/tag";

import { AppTopbar } from "@/components/app-topbar";
import { StatCard } from "@/components/dashboard/stat-card";

const stats = [
  {
    label: "Alertas activas",
    value: "24",
    icon: AlertTriangle,
    iconClassName: "bg-sky-500",
    note: (
      <>
        <span className="font-semibold text-foreground">12</span> nuevas
        desde el último turno
      </>
    ),
  },
  {
    label: "Reportes generados",
    value: "48",
    icon: FileText,
    iconClassName: "bg-orange-500",
    note: (
      <>
        <span className="font-semibold text-foreground">25</span> nuevos
        desde ayer
      </>
    ),
  },
  {
    label: "Registros totales",
    value: "15,320",
    icon: Database,
    iconClassName: "bg-slate-700",
    note: (
      <>
        <span className="font-semibold text-foreground">2,985</span>{" "}
        registros actualizados
      </>
    ),
  },
  {
    label: "Usuarios activos",
    value: "2,566",
    icon: Users,
    iconClassName: "bg-violet-500",
    note: (
      <>
        <span className="font-semibold text-foreground">320</span> conectados
        ahora
      </>
    ),
  },
];

const updates = [
  {
    title: "Nuevo sistema de reportes automáticos",
    description:
      "La generación automática de reportes redujo el tiempo de entrega en un 30%.",
    date: "20 de febrero, 2026",
  },
  {
    title: "Actualización del panel de datos",
    description:
      "Se aumentó la capacidad de almacenamiento en 500TB, reduciendo la latencia de consultas.",
    date: "5 de marzo, 2026",
  },
  {
    title: "Módulo de capacitación para el equipo",
    description:
      "El nuevo módulo de capacitación mejoró el cumplimiento de protocolos en un 20%.",
    date: "15 de febrero, 2026",
  },
];

const team = [
  { name: "Roberto Fox", role: "Analista de Datos", status: "online" },
  { name: "Teresa Webb", role: "Coordinadora", status: "online" },
  { name: "Arlene McCoy", role: "Supervisora", status: "2 horas" },
  { name: "Jacob Jones", role: "Auditor", status: "7 horas" },
  { name: "Jane Cooper", role: "Jefa de Operaciones", status: "1 día" },
];

export default function Home() {
  return (
    <>
      <AppTopbar
        crumbs={[
          { label: "Aplicación", href: "#" },
          { label: "Reportes", href: "#" },
          { label: "Resumen" },
        ]}
      />
      <div className="flex flex-1 flex-col gap-6 p-4 md:p-8">
        <div>
          <h1 className="text-2xl font-semibold">Resumen</h1>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="rounded-xl border bg-card text-card-foreground">
            <div className="flex flex-row items-center justify-between p-6">
              <h2 className="text-lg font-semibold">
                Actualizaciones recientes
              </h2>
              <Tag value="Q2 2026" severity="secondary" />
            </div>
            <div className="flex flex-col gap-4 p-6 pt-0">
              {updates.map((update, index) => (
                <div key={update.title}>
                  <p className="font-medium">{update.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {update.description}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {update.date}
                  </p>
                  {index < updates.length - 1 && (
                    <div className="mt-4 h-px bg-border" />
                  )}
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <Button label="Limpiar todo" severity="secondary" outlined size="small" />
                <Button label="Nueva entrada" severity="success" size="small" />
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-card text-card-foreground">
            <div className="p-6">
              <h2 className="text-lg font-semibold">Equipo</h2>
            </div>
            <div className="flex flex-col gap-4 p-6 pt-0">
              {team.map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <Avatar
                    label={member.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                    shape="circle"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="text-muted-foreground">Última actividad</p>
                    <p
                      className={
                        member.status === "online"
                          ? "flex items-center justify-end gap-1 font-medium text-emerald-600"
                          : "text-muted-foreground"
                      }
                    >
                      {member.status === "online" && (
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                      )}
                      {member.status === "online" ? "En línea" : member.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
