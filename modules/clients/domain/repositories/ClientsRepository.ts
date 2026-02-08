//vamos a definir las reglas / operaciones
//del repositorio para clientes

import { Customer } from "../entities/Customer";

export interface ClientsRepository {
    //definir el metodo para crear un cliente
   // create(client: Customer): Promise<Customer>;

    //definir el metodo para leer todos los cientes
    getAll(): Promise<Customer[]>;
}