import { useState } from "react";

// Services
import { useAdminInts } from "@/services/queries.service";

// Components
import { ErrorScreen } from "@/components/ErrorComponents";
import IntsList from "./Investment";
import Pagination from "@/components/Pagination";

// Icons
import { Loader2 } from "lucide-react";

const Index = () => {

    const [page, setPage] = useState<number>(1);
    const { data, isFetching, isLoading, isError, refetch } = useAdminInts(page, 50);

    if (isLoading || isFetching) {
        return (
            <div className="flex flex-col justify-center items-center h-[80vh]">
                <Loader2 className="size-6 text-primary animate-spin" />
                <p className="capitalize">Loading Investments</p>
            </div>
        )
    }

    if (isError) {
        return (
            <ErrorScreen variant="fullscreen" size="sm" type="500" onRetry={refetch} />
        );
    }

    const ints = data?.data?.data || [];
    const pages = data?.data?.pages || 1;

    return (
        <main className="space-y-6">
            {/* Header */}
            <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
                <div>
                    <h1 className="font-semibold text-xl md:text-2xl xl:text-3xl">
                        Investment Plans
                    </h1>
                    <p className="mt-1 text-muted-foreground smallText">
                        Manage the investment plans available on your platform.
                    </p>
                </div>

                {ints.length > 0 && (
                    <div className="bg-muted/50 px-3 py-1.5 border border-border rounded-lg w-fit">
                        <span className="font-medium text-sm">
                            {ints.length}
                        </span>{" "}
                        <span className="text-muted-foreground text-sm">
                            {ints.length === 1 ? "active investment" : "active investments"}
                        </span>
                    </div>
                )}
            </div>

            {/* Content */}
            {ints.length === 0 ? (
                <section className="flex flex-col justify-center items-center bg-card px-6 py-16 border border-border border-dashed rounded-xl text-center">
                    <h2 className="font-semibold text-base md:text-lg">
                        No Running Investment yet
                    </h2>
                    <p className="mt-1 max-w-md text-muted-foreground smallText">
                        No User has an active running investment
                    </p>
                </section>
            ) : (
                <>
                    <section>
                        <div className="mb-3">
                            <h2 className="font-medium text-base">
                                Available plans
                            </h2>

                            <p className="text-muted-foreground smallText">
                                Review and manage your current investment plans.
                            </p>
                        </div>

                        <IntsList investments={ints} />
                    </section>

                    {page > 1 && (
                        <div className="flex justify-center pt-2">
                            <Pagination pageSize={pages} defaultPage={page} page={page} onPageChange={(p) => setPage(p)} />
                        </div>
                    )}
                </>
            )}
        </main>
    );
}

export default Index;