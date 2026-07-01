"use client";

import * as React from "react";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { DataTable } from "primereact/datatable";
import { Dialog } from "primereact/dialog";
import { Dropdown } from "primereact/dropdown";
import { InputText } from "primereact/inputtext";
import { Tag } from "primereact/tag";
import { Toast } from "primereact/toast";

import { AppTopbar } from "@/components/app-topbar";

type Estado = "activo" | "inactivo";

type Cliente = {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
  estado: Estado;
};

const estadoOptions: { label: string; value: Estado }[] = [
  { label: "Activo", value: "activo" },
  { label: "Inactivo", value: "inactivo" },
];

const initialClientes: Cliente[] = [
  {
    id: 1,
    nombre: "Roberto Fox",
    email: "roberto.fox@ojodetigre.com",
    telefono: "+52 55 1234 5678",
    estado: "activo",
  },
  {
    id: 2,
    nombre: "Teresa Webb",
    email: "teresa.webb@ojodetigre.com",
    telefono: "+52 55 2345 6789",
    estado: "activo",
  },
  {
    id: 3,
    nombre: "Arlene McCoy",
    email: "arlene.mccoy@ojodetigre.com",
    telefono: "+52 55 3456 7890",
    estado: "inactivo",
  },
  {
    id: 4,
    nombre: "Jacob Jones",
    email: "jacob.jones@ojodetigre.com",
    telefono: "+52 55 4567 8901",
    estado: "activo",
  },
  {
    id: 5,
    nombre: "Jane Cooper",
    email: "jane.cooper@ojodetigre.com",
    telefono: "+52 55 5678 9012",
    estado: "inactivo",
  },
];

const emptyForm = { nombre: "", email: "", telefono: "", estado: "activo" as Estado };

export default function ClientesPage() {
  const [clientes, setClientes] = React.useState<Cliente[]>(initialClientes);
  const [dialogVisible, setDialogVisible] = React.useState(false);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [form, setForm] = React.useState(emptyForm);
  const toast = React.useRef<Toast>(null);

  function openNew() {
    setEditingId(null);
    setForm(emptyForm);
    setDialogVisible(true);
  }

  function openEdit(cliente: Cliente) {
    setEditingId(cliente.id);
    setForm({
      nombre: cliente.nombre,
      email: cliente.email,
      telefono: cliente.telefono,
      estado: cliente.estado,
    });
    setDialogVisible(true);
  }

  function save() {
    if (!form.nombre.trim() || !form.email.trim()) {
      toast.current?.show({
        severity: "warn",
        summary: "Faltan datos",
        detail: "Nombre y email son obligatorios.",
        life: 3000,
      });
      return;
    }

    if (editingId !== null) {
      setClientes((prev) =>
        prev.map((cliente) =>
          cliente.id === editingId ? { ...cliente, ...form } : cliente,
        ),
      );
      toast.current?.show({
        severity: "success",
        summary: "Cliente actualizado",
        detail: form.nombre,
        life: 3000,
      });
    } else {
      const nextId = Math.max(0, ...clientes.map((c) => c.id)) + 1;
      setClientes((prev) => [...prev, { id: nextId, ...form }]);
      toast.current?.show({
        severity: "success",
        summary: "Cliente creado",
        detail: form.nombre,
        life: 3000,
      });
    }

    setDialogVisible(false);
  }

  function remove(cliente: Cliente) {
    confirmDialog({
      message: `¿Seguro que quieres eliminar a ${cliente.nombre}?`,
      header: "Eliminar cliente",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Eliminar",
      rejectLabel: "Cancelar",
      accept: () => {
        setClientes((prev) => prev.filter((c) => c.id !== cliente.id));
        toast.current?.show({
          severity: "info",
          summary: "Cliente eliminado",
          detail: cliente.nombre,
          life: 3000,
        });
      },
    });
  }

  return (
    <>
      <AppTopbar
        crumbs={[{ label: "Aplicación", href: "#" }, { label: "Clientes" }]}
      />
      <div className="flex flex-1 flex-col gap-6 p-4 md:p-8">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Clientes</h1>
          <Button
            label="Nuevo cliente"
            icon="pi pi-plus"
            size="small"
            onClick={openNew}
          />
        </div>

        <div className="overflow-hidden rounded-xl border bg-card">
          <DataTable
            value={clientes}
            paginator
            rows={5}
            stripedRows
            size="small"
            emptyMessage="No hay clientes registrados."
          >
            <Column
              field="nombre"
              header="Cliente"
              body={(cliente: Cliente) => (
                <span className="text-sm font-medium">{cliente.nombre}</span>
              )}
            />
            <Column field="email" header="Email" />
            <Column field="telefono" header="Teléfono" />
            <Column
              header="Estado"
              body={(cliente: Cliente) => (
                <Tag
                  value={cliente.estado === "activo" ? "Activo" : "Inactivo"}
                  severity={cliente.estado === "activo" ? "success" : "secondary"}
                />
              )}
            />
            <Column
              header=""
              style={{ width: "6rem" }}
              body={(cliente: Cliente) => (
                <div className="flex justify-end gap-1">
                  <Button
                    icon="pi pi-pencil"
                    text
                    rounded
                    size="small"
                    onClick={() => openEdit(cliente)}
                    aria-label="Editar"
                  />
                  <Button
                    icon="pi pi-trash"
                    text
                    rounded
                    size="small"
                    severity="danger"
                    onClick={() => remove(cliente)}
                    aria-label="Eliminar"
                  />
                </div>
              )}
            />
          </DataTable>
        </div>
      </div>

      <Dialog
        visible={dialogVisible}
        onHide={() => setDialogVisible(false)}
        header={editingId !== null ? "Editar cliente" : "Nuevo cliente"}
        style={{ width: "28rem" }}
        modal
      >
        <div className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="nombre" className="text-sm font-medium">
              Nombre
            </label>
            <InputText
              id="nombre"
              className="p-inputtext-sm"
              value={form.nombre}
              onChange={(event) =>
                setForm((f) => ({ ...f, nombre: event.target.value }))
              }
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <InputText
              id="email"
              type="email"
              className="p-inputtext-sm"
              value={form.email}
              onChange={(event) =>
                setForm((f) => ({ ...f, email: event.target.value }))
              }
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="telefono" className="text-sm font-medium">
              Teléfono
            </label>
            <InputText
              id="telefono"
              className="p-inputtext-sm"
              value={form.telefono}
              onChange={(event) =>
                setForm((f) => ({ ...f, telefono: event.target.value }))
              }
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="estado" className="text-sm font-medium">
              Estado
            </label>
            <Dropdown
              inputId="estado"
              value={form.estado}
              options={estadoOptions}
              optionLabel="label"
              optionValue="value"
              onChange={(event) =>
                setForm((f) => ({ ...f, estado: event.value as Estado }))
              }
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              label="Cancelar"
              severity="secondary"
              outlined
              onClick={() => setDialogVisible(false)}
            />
            <Button label="Guardar" onClick={save} />
          </div>
        </div>
      </Dialog>

      <ConfirmDialog />
      <Toast ref={toast} />
    </>
  );
}
