// Temporary database

export interface Assignment {
  id: string
  title: string
  course: string
  dueDate: string
  status: string
  createdAt: string
}

export const assignments: Assignment[] = []