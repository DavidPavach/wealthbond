import { createFileRoute } from '@tanstack/react-router';
import { APP_NAME } from '../__root';

// Components
import Infrastructure from '@/pages/Home/Infrastructure';

export const Route = createFileRoute('/_home/infrastructure')({

  head: () => ({
    meta: [
      {
        title: `Infrastructure | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Infrastructure />
}
