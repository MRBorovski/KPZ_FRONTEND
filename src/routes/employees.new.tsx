import { createFileRoute } from "@tanstack/react-router";

import { NewEmployeePage } from "../pages/NewEmployeePage";

export const Route = createFileRoute("/employees/new")({
  component: NewEmployeePage,
});