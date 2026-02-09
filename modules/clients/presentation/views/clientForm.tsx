//ClientFrom.tsx

//implementar el formulario
//para cliente

"use client";

import { Input } from "@heroui/input";
import { useState } from "react";
import { SupabaseClientsRepository } from "../../infraestructure/repositories/supabaseClientsRepository";
import { Button } from "@heroui/button";
import { Customer } from "../../domain/entities/Customer";

interface Props {
    onClose: () => void;
    mode: "create" | "edit";
    initialData?: Customer;
    onSave?: (updatedCustomer: Customer) => void
}

export function ClientForm({ onClose, mode, initialData, onSave }: Props) {
    const [customers, setCustomers] = useState<Customer>(
        initialData ?? {
            id: undefined,
            name: "",
            person: "FISICO",
            email: "",
            numberphone: "",
            rfc: "",
            address: "",
            zipcode: ""
        });

    const repo = new SupabaseClientsRepository();

    const insertCustomer = async () => {
        try {
            const res = await fetch("/api/customers", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customers),
            });

            if (!res.ok) throw new Error("Error al guardar");

            alert("Cliente guardado correctamente");
            onSave?.(await res.json());
            onClose();
        } catch (error) {
            console.error(error);
            alert("Error al guardar cliente");
        }
    };

    const updateCustomer = async () => {
        if (!customers.id) {
            alert("Error: Cliente no tiene un ID válido");
            return;
        }

        try {
            const res = await fetch(`/api/customers/${customers.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customers),
            });

            if (!res.ok) throw new Error("Error al actualizar");

            alert("Cliente actualizado correctamente");
            onClose();
        } catch (error) {
            console.error(error);
            alert("Error al actualizar cliente");
        }
    };

    return (
        <section>
            <label>Nombre</label>
            <Input
                placeholder="Nombre"
                className="max-w-xs"
                type="text"
                variant="bordered"
                required
                value={customers.name}
                onChange={(e) =>
                    setCustomers({ ...customers, name: e.target.value })}
            />

            <div
                className="m-8"
            >
                <label>Tipo de persona</label>
                <select
                    value={customers.person}
                    onChange={(e) =>
                        setCustomers({ ...customers, person: e.target.value as "FISICO" | "MORAL" })
                    }
                >
                    <option value="FISICO">Físico</option>
                    <option value="MORAL">Moral</option>
                </select>
            </div>

            <label>Email</label>
            <Input
                placeholder="Email"
                className="max-w-xs"
                type="email"
                variant="bordered"
                required
                value={customers.email}
                onChange={(e) => setCustomers({ ...customers, email: e.target.value })}
            />

            <label>Numero de telefono</label>
            <Input
                placeholder="Numero de telefono"
                className="max-w-xs"
                type="text"
                variant="bordered"
                value={customers.numberphone}
                onChange={(e) => setCustomers({ ...customers, numberphone: e.target.value })}
            />

            <label>Ingrese si rfc</label>
            <Input
                placeholder="rfc"
                className="max-w-xs"
                type="text"
                variant="bordered"
                value={customers.rfc}
                onChange={(e) => setCustomers({ ...customers, rfc: e.target.value })}
            />

            <label>Direccion</label>
            <Input
                placeholder="Direccion"
                className="max-w-xs"
                type="text"
                variant="bordered"
                required
                value={customers.address}
                onChange={(e) => setCustomers({ ...customers, address: e.target.value })}
            />

            <label>Ingrese su codigo postal</label>
            <Input
                placeholder="Codigo postal"
                className="max-w-xs"
                type="text"
                variant="bordered"
                required
                value={customers.zipcode}
                onChange={(e) => setCustomers({ ...customers, zipcode: e.target.value })}
            />

            <Button
                color="primary"
                onClick={mode === "create" ? insertCustomer : updateCustomer}
            >
                {mode === "create" ? "Guardar cliente" : "Actualizar cliente"}
            </Button>
        </section>
    );
}