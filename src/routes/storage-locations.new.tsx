import { createFileRoute } from "@tanstack/react-router";

import { NewStorageLocationPage } from "../pages/NewStorageLocationPage";

export const Route = createFileRoute("/storage-locations/new")({
  component: NewStorageLocationPage,
});