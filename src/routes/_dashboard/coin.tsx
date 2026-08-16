import { createFileRoute } from '@tanstack/react-router';

// Components
import Coin from "@/pages/User/Coin";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/coin')({

  head: () => ({
    meta: [
      {
        title: `Coin Page | ${APP_NAME}`,
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>) => ({
    coin: search.coin as string,
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Coin />
}
