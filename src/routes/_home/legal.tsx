import { createFileRoute } from '@tanstack/react-router';

// Components
import Legal from "@/pages/Home/Legal";
import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_home/legal')({

  head: () => ({
    meta: [
      {
        title: `Legal | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Legal />
}
