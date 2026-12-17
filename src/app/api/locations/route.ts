import { NextRequest, NextResponse } from "next/server";
import { readStore, StoreLocation, writeStore } from "@/lib/db";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export async function GET() {
  const db = readStore();
  return NextResponse.json({ locations: db.locations });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { label, title, address, state } = await req.json();
    if (!title || !address) {
      return NextResponse.json(
        { error: "Branch title and address are required" },
        { status: 400 }
      );
    }
    const db = readStore();
    const newLoc: StoreLocation = {
      id: `loc-${Date.now()}`,
      label: String(label || "Branch").trim(),
      title: String(title).trim(),
      address: String(address).trim(),
      state: String(state || "Nigeria").trim(),
    };
    db.locations.push(newLoc);
    writeStore(db);
    return NextResponse.json({ location: newLoc }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add location" },
      { status: 400 }
    );
  }
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id, label, title, address, state } = await req.json();
    const db = readStore();
    const idx = db.locations.findIndex((l) => l.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { error: "Location not found" },
        { status: 404 }
      );
    }
    db.locations[idx] = {
      ...db.locations[idx],
      label: label !== undefined ? String(label).trim() : db.locations[idx].label,
      title: title !== undefined ? String(title).trim() : db.locations[idx].title,
      address:
        address !== undefined ? String(address).trim() : db.locations[idx].address,
      state: state !== undefined ? String(state).trim() : db.locations[idx].state,
    };
    writeStore(db);
    return NextResponse.json({ location: db.locations[idx] });
  } catch {
    return NextResponse.json(
      { error: "Failed to update location" },
      { status: 400 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { id } = await req.json();
    const db = readStore();
    db.locations = db.locations.filter((l) => l.id !== id);
    writeStore(db);
    return NextResponse.json({ deletedId: id });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete location" },
      { status: 400 }
    );
  }
}
