import { createFileRoute } from "@tanstack/react-router";

import { EditEmployeePage } from "../pages/EditEmployeePage";

export const Route = createFileRoute("/employees/$employeeId")({
  component: EditEmployeePage,
});