import { createFileRoute } from '@tanstack/react-router';

// Import Components
import Strategies from "@/pages/User/Strategies";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/strategies')({

  head: () => ({
    meta: [
      {
        title: `Strategies | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Strategies />
}
