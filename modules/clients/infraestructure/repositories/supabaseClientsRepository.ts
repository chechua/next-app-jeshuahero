// Implementar el repositorio de clientes 
// que se conecta a supabase

import { createClient } from "@/lib/supabase/server";
import { Customer } from "../../domain/entities/Customer";
import { ClientsRepository } from "../../domain/repositories/ClientsRepository";

export class SupabaseClientsRepository implements ClientsRepository {


    async create(client: Customer): Promise<Customer> {
        const supabase = await createClient();

        const { data, error } = await supabase
            .from("customers")
            .insert({
                name: client.name,
                person: client.person,
                email: client.email,
                numberphone: client.numberphone,
                rfc: client.rfc,
                address: client.address,
                zipcode: client.zipcode,
            })
            .select()
            .single();

        if (error) throw error;

        return data;

    }
    //retornar el registro del cliente

    /*
    * Retornar la lista de clientes
    */

    async getAll(): Promise<Customer[]> {

        //instancia del supabase
        const supabase = await createClient();

        let { data: customers, error } = await supabase
            .from('customers')
            .select('*');

        //si hay error, propagar el error
        if (error) throw new Error(error.message);

        //retornar la lista de clientes
        //retornar sin hacer mapeo
        return customers ?? [];
    }

    async deleteClientById(id: string) {

        const supabase = await createClient();

        const { error } = await supabase
            .from('customers') 
            .delete()
            .eq('id', id)

        if (error) {
            throw new Error(error.message)
        }
    }

    async update(client: Customer): Promise<Customer> {
    if (!client.id) throw new Error("Cliente no tiene un ID válido");

    const supabase = await createClient();

    const { data, error } = await supabase
        .from("customers")
        .update({
            name: client.name,
            person: client.person,
            email: client.email,
            numberphone: client.numberphone,
            rfc: client.rfc,
            address: client.address,
            zipcode: client.zipcode
        })
        .eq("id", client.id)
        .select()
        .single();

    if (error) throw error;

    return data;
}


}