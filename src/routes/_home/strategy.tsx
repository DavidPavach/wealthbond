import { createFileRoute } from '@tanstack/react-router';
import { APP_NAME } from '../__root';

// Component
import Strategy from "@/pages/Home/Strategy";

export const Route = createFileRoute('/_home/strategy')({

  head: () => ({
    meta: [
      {
        title: `Strategy | ${APP_NAME}`,
      },
    ],
  }),
  
  component: RouteComponent,
})

function RouteComponent() {
  return <Strategy />
}
