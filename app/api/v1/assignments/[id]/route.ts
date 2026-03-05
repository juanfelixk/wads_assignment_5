import { NextResponse } from "next/server"
import { assignments } from "@/lib/db"

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params

  const assignment = assignments.find(a => a.id === id)

  if (!assignment) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    )
  }

  return NextResponse.json(assignment)
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params

  const index = assignments.findIndex(a => a.id === id)

  if (index === -1) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    )
  }

  const body = await req.json()

  assignments[index] = {
    ...assignments[index],
    ...body,
  }

  return NextResponse.json(assignments[index])
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params

  const index = assignments.findIndex(a => a.id === id)

  if (index === -1) {
    return NextResponse.json(
      { error: "Assignment not found" },
      { status: 404 }
    )
  }

  assignments.splice(index, 1)

  return NextResponse.json({
    message: "Assignment deleted successfully"
  })
}