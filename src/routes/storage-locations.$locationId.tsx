import { createFileRoute } from "@tanstack/react-router";

import { EditStorageLocationPage } from "../pages/EditStorageLocationPage";

export const Route = createFileRoute("/storage-locations/$locationId")({
  component: EditStorageLocationPage,
});