'use client'
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { useState } from "react";
import { Customer } from "../../domain/entities/Customer";
import { deleteClientAction } from "@/app/customerFom/deleteActions";

interface Props {
  onClose: () => void
  InitialId?: string
  name?: string
}


export default function ClientsDelete( {onClose, name, InitialId} : Props) {
    const [loading, setLoading] = useState(false)

  const handleDelete = async () => {
    if (!InitialId) {
      alert("No hay un cliente seleccionado")
      return
    }

    try {
      setLoading(true)
      await deleteClientAction(InitialId)
      alert("Cliente eliminado correctamente")
      onClose() // cerrar modal
    } catch (error) {
      alert("Error al eliminar cliente")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="flex flex-col gap-4">
      <p>
        ¿Estás seguro de que deseas eliminar al cliente 
        <strong> {name} </strong>
        con ID:
        <strong >{InitialId}</strong>?
      </p>

      <Button
        color="danger"
        isLoading={loading}
        onPress={handleDelete}
        isDisabled={!InitialId}
      >
        Eliminar cliente
      </Button>
    </section>
  );
}