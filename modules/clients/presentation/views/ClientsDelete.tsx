'use client'

import { Button } from "@heroui/button";
import { useState } from "react";

interface Props {
  onClose: () => void
  InitialId?: string
  name?: string
  onDeleted: (id: string) => void
}

export default function ClientsDelete({
  onClose,
  name,
  InitialId,
  onDeleted,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!InitialId) return;

    try {
      setLoading(true);

      const res = await fetch(`/api/customers/${InitialId}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Error al eliminar");
      }

      onDeleted(InitialId); 
      onClose();            
    } catch (error) {
      console.error(error);
      alert("Error al eliminar cliente");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col gap-4">
      <p>
        ¿Seguro que deseas eliminar al cliente
        <strong> {name} </strong>?
      </p>

      <Button
        color="danger"
        isLoading={loading}
        onPress={handleDelete}
      >
        Eliminar cliente
      </Button>
    </section>
  );
}
