import { SupabaseClientsRepository } from "@/modules/clients/infraestructure/repositories/supabaseClientsRepository";
import { NextResponse } from "next/server";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const body = await req.json();
  const repo = new SupabaseClientsRepository();

  try {
    const updated = await repo.update({ ...body, id }); // aseguramos que el id viene del params
    return NextResponse.json(updated, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const repo = new SupabaseClientsRepository();

  try {
    await repo.deleteClientById(id);
    return NextResponse.json({ message: "Cliente eliminado" }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
