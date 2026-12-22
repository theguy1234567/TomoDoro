import { NextResponse } from "next/server";
import ConnectToDb from "@/dbconfig/connect";

export async function GET(req) {
  try {
    await ConnectToDb();
    return NextResponse.json(
      { message: "hello from backend", success: true },
      { status: 200 },
    );
  } catch (error) {
    console.log("Healthcheck failed ", error);

    return NextResponse.json(
      { message: "Server not Responding", success: false },
      { status: 500 },
    );
  }
}
