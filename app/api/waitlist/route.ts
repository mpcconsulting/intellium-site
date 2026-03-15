import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

interface WaitlistEntry {
  email: string;
  timestamp: string;
  ip?: string;
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const entry: WaitlistEntry = {
      email: email.toLowerCase().trim(),
      timestamp: new Date().toISOString(),
      ip: req.headers.get("x-forwarded-for") ?? "unknown",
    };

    // Store to JSON file (data directory)
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "waitlist.json");

    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // Read existing entries
    let entries: WaitlistEntry[] = [];
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf-8");
      entries = JSON.parse(raw);
    }

    // Check for duplicate
    if (entries.some((e) => e.email === entry.email)) {
      return NextResponse.json(
        { message: "Already registered" },
        { status: 200 }
      );
    }

    entries.push(entry);
    fs.writeFileSync(filePath, JSON.stringify(entries, null, 2));

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
