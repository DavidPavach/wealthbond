import { createFileRoute } from '@tanstack/react-router';

// Component
import Forgot from "@/pages/Auth/Forgot";
import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_auth/forgot')({

  head: () => ({
    meta: [
      {
        title: `Forgot Passwor | ${APP_NAME}`,
      },
    ],
  }),

  validateSearch: (search: Record<string, unknown>) => ({
    email: search.email as string | undefined,
    verify: search.verify as string | undefined,
  }),
  
  component: RouteComponent,
})

function RouteComponent() {
  return <Forgot />
}
