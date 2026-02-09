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

    const [selectedClient, setSelectedClient] = useState<Customer | null>(null)

    const [formMode, setFormMode] = useState<"create" | "edit">("create")

    const [clientList, setClientList] = useState<Customer[]>(clients);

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
                            onPress={() => {
                                setSelectedClient(client)
                                setFormMode("edit")
                                onOpenInsert();
                            }}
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
            {/*modal de insertar y actualizar*/}
            <Modal isOpen={isOpenInsert} onOpenChange={onOpenChangeInsert}>
                <ModalContent>
                    <ModalHeader>
                        {formMode === "create" ? "Agregar Cliente" : "Editar Cliente"}
                    </ModalHeader>

                    <ModalBody>
                        <ClientForm
                            onClose={onOpenChangeInsert}
                            mode={formMode}
                            initialData={selectedClient ?? undefined}
                            onSave={(customer) => {
                                if (formMode === "create") {
                                    setClientList([...clientList, customer]);
                                } else {
                                    setClientList(clientList.map(c => c.id === customer.id ? customer : c));
                                }
                            }}
                        />
                    </ModalBody>

                    <ModalFooter>
                        <Button onPress={onOpenChangeInsert}>Cancelar</Button>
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
                                    onDeleted={(id) => {
                                        setClientList((prev) => prev.filter(c => c.id !== id));
                                    }}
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
                    onPress={() => {
                        setSelectedClient(null)
                        setFormMode("create")
                        onOpenInsert()
                    }}
                > Agregar</Button>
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
                <TableBody items={clientList}>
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