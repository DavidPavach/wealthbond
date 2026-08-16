import { createFileRoute } from '@tanstack/react-router';

// Components
import Discover from "@/pages/User/Discover";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/discover')({

  head: () => ({
    meta: [
      {
        title: `Discover | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Discover />
}
