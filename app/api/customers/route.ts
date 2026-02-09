import { SupabaseClientsRepository } from "@/modules/clients/infraestructure/repositories/supabaseClientsRepository";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const repo = new SupabaseClientsRepository();

  try {
    const customer = await repo.create(body);
    return NextResponse.json(customer, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// Agrega esta función para actualizar
export async function PUT(req: Request) {
  const body = await req.json();
  const repo = new SupabaseClientsRepository();

  // en body debe venir el ID del cliente
  if (!body.id) {
    return NextResponse.json({ message: "Cliente sin ID" }, { status: 400 });
  }

  try {
    const updated = await repo.update(body); // tu método update en el repositorio
    return NextResponse.json(updated, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
