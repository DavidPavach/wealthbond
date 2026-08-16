import { createFileRoute } from '@tanstack/react-router';

// Components
import Deposit from "@/pages/User/Deposits/CryptoIndex";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/deposit')({

  head: () => ({
    meta: [
      {
        title: `Deposit Page | ${APP_NAME}`,
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>) => ({
    method: search.method as string | undefined,
  }),
  
  component: RouteComponent,
})

function RouteComponent() {
  return <Deposit />;
}
