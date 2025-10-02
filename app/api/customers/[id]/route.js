import Customer from "@/models/Customer";
import dbConnect from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  await dbConnect();
  console.log("Params:", params);
  const customer = await Customer.findById(params.id);
  console.log({ customer });
  return NextResponse.json(customer);
}

export async function DELETE(req, { params }) {
  await dbConnect();
  const customer = await Customer.findByIdAndDelete(params.id);
  return NextResponse.json(customer);
}
