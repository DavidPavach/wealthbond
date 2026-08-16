import { createFileRoute } from '@tanstack/react-router';

// Components
import Referrals from "@/pages/User/Referral";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/referrals')({

  head: () => ({
    meta: [
      {
        title: `Your Referrals | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Referrals />
}
