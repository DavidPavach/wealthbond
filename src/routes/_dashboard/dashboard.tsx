import { createFileRoute } from '@tanstack/react-router';

// Components
import Dashboard from "@/pages/User/Dashboard";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/dashboard')({

  head: () => ({
    meta: [
      {
        title: `Dashboard | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Dashboard />;
}
