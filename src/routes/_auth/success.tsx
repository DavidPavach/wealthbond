import { createFileRoute } from '@tanstack/react-router';

// Components
import Success from "@/pages/Auth/Success";

import { APP_NAME } from '../__root'

export const Route = createFileRoute('/_auth/success')({

    head: () => ({
        meta: [
            {
                title: `Create Account | ${APP_NAME}`,
            },
        ],
    }),
    component: RouteComponent,
})

function RouteComponent() {
    return <Success />
}
