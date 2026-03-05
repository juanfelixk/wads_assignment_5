"use client"

import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"
import { swaggerSpec } from "@/swagger/swagger"

export default function DocsPage() {
  return <SwaggerUI spec={swaggerSpec} />
}