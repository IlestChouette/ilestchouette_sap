import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { supabaseAdmin } from "@/app/_lib/supabaseAdmin";

// Commandes terminées d'une année en CSV, sans données personnelles des clients
export async function GET(req: Request) {
  const jar = await cookies();
  const token = process.env.ADMIN_COOKIE_TOKEN;
  if (!token || jar.get("iec_admin_auth")?.value !== token) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const year = parseInt(new URL(req.url).searchParams.get("year") ?? "") || new Date().getFullYear();

  // ponytail: limite Supabase de 1000 lignes ; paginer si le volume annuel la dépasse
  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select("id, created_at, service_type, price_total")
    .eq("status", "terminee")
    .gte("created_at", `${year}-01-01`)
    .lt("created_at", `${year + 1}-01-01`)
    .order("created_at");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { data: assignments, error: assError } = await supabaseAdmin
    .from("assignments")
    .select("order_id, payment_method")
    .in("order_id", (orders ?? []).map((o) => o.id));
  if (assError) return NextResponse.json({ error: assError.message }, { status: 500 });

  const paiement = new Map<string, string>();
  for (const a of assignments ?? []) if (a.payment_method) paiement.set(a.order_id, a.payment_method);

  const lignes = ["Date;Commande;Service;Montant EUR;Paiement"];
  for (const o of orders ?? []) {
    const montant = Number(o.price_total ?? 0).toFixed(2).replace(".", ",");
    lignes.push([o.created_at.slice(0, 10), String(o.id).slice(0, 8), o.service_type ?? "", montant, paiement.get(o.id) ?? "non renseigné"].join(";"));
  }

  return new NextResponse("﻿" + lignes.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ventes-${year}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
