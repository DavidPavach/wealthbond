import { createFileRoute } from '@tanstack/react-router';

// Components
import Kyc from '@/pages/Auth/Kyc';

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_auth/kyc')({
  head: () => ({
    meta: [
      {
        title: `KYC | ${APP_NAME}`,
      },
    ],
  }),

  component: RouteComponent,
})

function RouteComponent() {
  return <Kyc />;
}
