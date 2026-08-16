import { createFileRoute } from '@tanstack/react-router';

// Components
import Withdraw from '@/pages/User/Withdraw';

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/withdraw')({

  head: () => ({
    meta: [
      {
        title: `Withdraw | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Withdraw />
}
