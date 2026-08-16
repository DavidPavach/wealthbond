import { createFileRoute } from '@tanstack/react-router';

// Components
import Create from "@/pages/Auth/Create";

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_auth/create')({
  head: () => ({
    meta: [
      {
        title: `Create Account | ${APP_NAME}`,
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>) => ({
    ref: search.ref as string | undefined,
  }),
  
  component: RouteComponent,
})

function RouteComponent() {
  return <Create />
}
