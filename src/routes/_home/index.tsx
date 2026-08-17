import { createFileRoute } from '@tanstack/react-router';

// Components
import LandingPage from "@/pages/Home/LandingPage";
import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_home/')({

  head: () => ({
    meta: [
      {
        title: `Home | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <LandingPage />
}
