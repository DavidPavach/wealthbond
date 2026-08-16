import { createFileRoute } from '@tanstack/react-router';

// Components
import Skip from '@/pages/Auth/Skip';

import { APP_NAME } from '../__root';

export const Route = createFileRoute('/_auth/skip')({

    head: () => ({
        meta: [
            {
                title: `Skip KYC | ${APP_NAME}`,
            },
        ],
    }),

    component: RouteComponent,
})

function RouteComponent() {
    return <Skip />;
}
