import { SupabaseClientsRepository } from "@/modules/clients/infraestructure/repositories/supabaseClientsRepository";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
  const body = await req.json();
  const repo = new SupabaseClientsRepository();

  try {
    const customer = await repo.create(body);
    return NextResponse.json(customer, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}