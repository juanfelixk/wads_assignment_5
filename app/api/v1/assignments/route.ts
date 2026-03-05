import { NextResponse } from "next/server"
import { assignments } from "@/lib/db"
import { v4 as uuidv4 } from "uuid"

export async function GET() {
  try {
    return NextResponse.json({ data: assignments }, { status: 200 })
  } catch {
    return NextResponse.json(
      { error: "Failed to retrieve assignments" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()

    if (!body.title || !body.course || !body.dueDate) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const newAssignment = {
      id: uuidv4(),
      title: body.title,
      course: body.course,
      dueDate: body.dueDate,
      status: body.status || "pending",
      createdAt: new Date().toISOString(),
    }

    assignments.push(newAssignment)

    return NextResponse.json(newAssignment, { status: 201 })

  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}