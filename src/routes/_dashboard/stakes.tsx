import { createFileRoute } from '@tanstack/react-router';

// Components
import Stakes from '@/pages/User/Stakes';

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_dashboard/stakes')({

  head: () => ({
    meta: [
      {
        title: `Stakes | ${APP_NAME}`,
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>) => ({
    plan: search.plan as string | undefined,
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Stakes />
}
