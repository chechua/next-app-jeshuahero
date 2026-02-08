//ClientsView.tsx
'use client'

import { useCallback, useState } from "react";
import { Customer } from "../../domain/entities/Customer";
import { Table, TableHeader, TableBody, TableColumn, TableRow, TableCell } from "@heroui/table";
import { Key } from "@react-types/shared";
import { Button, ButtonGroup } from "@heroui/button";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from "@heroui/modal";
import ClientsDelete from "./ClientsDelete";
import { ClientForm } from "./clientForm";

interface Props {
    clients: Customer[],
}

//definir las columnas
export const columns = [
    { name: "ID", uid: "id" },
    { name: "Nombre", uid: "name" },
    { name: "Persona", uid: "person" },
    { name: "email", uid: "email" },
    { name: "Numero de telefono", uid: "numberphone" },
    { name: "rfc", uid: "rfc" },
    { name: "Direccion", uid: "address" },
    { name: "Codigo Postal", uid: "zipcode" },
    { name: "Acciones", uid: "actions" },
];


export function ClientsView({ clients }: Props) {

    const { isOpen: isOpenDelete, onOpen: onOpenDelete, onOpenChange: onOpenChangeDelete } = useDisclosure()

    const [selectedClientId, setSelectedClientId] = useState("")

    const [selectedClientName, setSelectedClientName] = useState("")

    const { isOpen: isOpenInsert, onOpen: onOpenInsert, onOpenChange: onOpenChangeInsert } = useDisclosure()

    const renderCell = useCallback((client: Customer, columnKey: Key) => {

        //renderizar el contenido especial
        //para la columna requerida
        switch (columnKey) {

            // case "isMoral":
            //    return client.person ? "Moral " : "Fisica";

            case "actions":
                return (
                    <div>
                        <Button
                            color="success"
                        >
                            Editar
                        </Button>

                        <Button
                            color="danger"
                            onPress={() => {
                                setSelectedClientId(client.id || "")  // prellenamos el id
                                setSelectedClientName(client.name)
                                onOpenDelete()                        // abrimos el modal
                            }}
                        >
                            Eliminar
                        </Button>
                    </div>
                );
            default:
                return client[columnKey as keyof Customer];
        }

    }, []);

    return (
        //modal para insertar






        <div>
            {/*modal de insertar */}
            <Modal isOpen={isOpenInsert} onOpenChange={onOpenChangeInsert}>
                <ModalContent>
                    <ModalHeader>Agregar Cliente</ModalHeader>
                    <ModalBody>
                        <ClientForm
                            onClose={onOpenChangeInsert} // pasamos prop para cerrar el modal desde ClientForm
                        />
                    </ModalBody>
                    <ModalFooter>
                        <Button color="primary" 
                        onPress={onOpenChangeInsert}
                         >
                            Cancelar
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>


            {/*modal de eliminar */}
            <Modal isOpen={isOpenDelete} onOpenChange={onOpenChangeDelete}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">Eliminar registro</ModalHeader>
                            <ModalBody>
                                <ClientsDelete
                                    onClose={onClose}
                                    name={selectedClientName}
                                    InitialId={selectedClientId}
                                />
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>





            <div>
                <span>CLIENTES</span>
                <Button
                    color="primary"
                    onPress={onOpenInsert}
                >
                    Agregar
                </Button>
            </div>

            {/*tabla o lista de clientes*/}
            <Table aria-label="Example table with custom cells">
                <TableHeader columns={columns}>
                    {(column) => (
                        <TableColumn key={column.uid} align={column.uid === "actions" ? "center" : "start"}>
                            {column.name}
                        </TableColumn>
                    )}
                </TableHeader>
                <TableBody items={clients}>
                    {(item) => (
                        <TableRow key={item.id}>
                            {(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}
                        </TableRow>
                    )}
                </TableBody>
            </Table>

        </div>
    );
}