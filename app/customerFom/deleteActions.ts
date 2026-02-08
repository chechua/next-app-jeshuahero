'use server'

import { SupabaseClientsRepository } from "@/modules/clients/infraestructure/repositories/supabaseClientsRepository"



export async function deleteClientAction(id: string) {
  const repo = new SupabaseClientsRepository()
  await repo.deleteClientById(id)  // ⚡ aquí es donde se hace el delete
}