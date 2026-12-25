import {
  createFileRoute,
  Outlet,
  redirect,
} from "@tanstack/react-router";

import { useAuthStore } from "../store/authStore";

export const Route = createFileRoute("/storage-locations")({
  beforeLoad: () => {
    const token = useAuthStore.getState().token;

    if (!token) {
      return redirect({
        to: "/login",
      });
    }

    return undefined;
  },

  component: Outlet,
});