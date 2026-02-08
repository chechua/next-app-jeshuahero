//pagina del lado del servidor
//lo que deve de hacer es leer la lista de clientes 
//y luego pasarla al View de Clientes

import { SupabaseClientsRepository } from "@/modules/clients/infraestructure/repositories/supabaseClientsRepository";
import { ClientsView } from "@/modules/clients/presentation/views/ClientsView";

export default async function ClientsPage() {
    //se instancia el repositorio
    const repo = new SupabaseClientsRepository();

    //leer los clientes
    const clients = await repo.getAll();

    //retornar el view
    return(
        <ClientsView
        clients={clients}
        />
    );
}