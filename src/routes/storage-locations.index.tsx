import { createFileRoute } from "@tanstack/react-router";

import { StorageLocationsPage } from "../pages/StorageLocationsPage";

export const Route = createFileRoute("/storage-locations/")({
  component: StorageLocationsPage,
});