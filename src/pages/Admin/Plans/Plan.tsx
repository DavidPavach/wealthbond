import { useState } from "react";
import { toast } from "react-fox-toast";

// Utils and Services
import { formatCurrency, formatDate, notEmpty, toNumberSafe } from "@/utils/format";
import { useAdminDeletePlan, useAdminEditPlan } from "@/services/mutations.service";

// Components
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import {
    AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
    AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction
} from "@/components/ui/alert-dialog";

// Icons
import { Loader } from "lucide-react";
import { Trash } from "iconsax-reactjs";
import { cn } from "@/lib/utils";



export default function PlanEditor({ plans }: { plans: Plans[] }) {

    const [query, setQuery] = useState<string>("");
    const [active, setActive] = useState<Plans | null>(null);
    const [newValue, setNewValues] = useState<Record<string, string | number>>({});

    const filterPlans = () => {
        const q = query.trim().toLowerCase();
        if (!q) return plans;
        return plans.filter((p) => {
            return (
                p.title.toLowerCase().includes(q) ||
                p._id.toLowerCase().includes(q)
            );
        });
    };
    const filtered = filterPlans();

    const cancel = () => {
        setActive(null);
        setNewValues({})
    }

    const updatePlan = useAdminEditPlan();
    const handleEdit = () => {

        if (!active) return toast.error("No active plan to update.");

        if (notEmpty(newValue ?? {})) {
            updatePlan.mutate({ planId: active._id, ...newValue } as EditPlanPayload, {
                onSuccess: () => {
                    toast.success("Plan updated successfully!");
                    setActive(null);
                },
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                onError: (error: any) => {
                    const message = error?.response?.data?.message || "Failed to update plan. Kindly retry.";
                    toast.error(message);
                },
            })
        } else {
            return toast.error("Kindly update a value to continue.")
        }
    }

    const deletePlan = useAdminDeletePlan();
    const handleDelete = (planId: string) => {
        if (!planId) return toast.error("No plan selected for deletion.");
        deletePlan.mutate(planId, {
            onSuccess: () => {
                toast.success("Plan deleted successfully!");
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onError: (error: any) => {
                const message = error?.response?.data?.message || "Failed to delete plan. Kindly retry.";
                toast.error(message);
            },
        })
    }

    return (
        <section className="md:mb-20 lg:mb-0 w-full">
            <Card className="bg-card p-4 border-border text-card-foreground">
                <CardHeader className="space-y-2">
                    <div className="flex md:flex-row flex-col md:justify-between md:items-center gap-2">
                        <div className="min-w-0">
                            <CardTitle className="text-sm md:text-base xl:text-lg">Plans</CardTitle>
                            <CardDescription className="smallText">
                                Edit title, type, limits, ROI, and duration.
                            </CardDescription>
                        </div>

                        <div className="flex items-center gap-2">
                            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title, type, or id…"
                                className="bg-background w-full md:w-[320px]" />
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <div className="gap-4 grid md:grid-cols-2">
                        {filtered.map((p) => (
                            <Card key={p._id} className="bg-background border-border overflow-hidden">
                                <CardHeader className="space-y-4 p-4 pb-3">
                                    {/* Header */}
                                    <div className="flex justify-between items-start gap-4">
                                        <div className="space-y-1.5 min-w-0">
                                            <CardTitle className="font-semibold text-sm md:text-base truncate capitalize">
                                                {p.title}
                                            </CardTitle>

                                            <CardDescription className="text-xs md:text-sm line-clamp-2 leading-relaxed">
                                                {p.description || "No description provided"}
                                            </CardDescription>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-1.5 shrink-0">
                                            <Button type="button" variant="outline" size="sm" onClick={() => setActive(p)} className="px-3 h-8">
                                                Edit
                                            </Button>

                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button type="button" variant="destructive" size="icon" className="size-8" aria-label={`Delete ${p.title}`} disabled={deletePlan.isPending}>
                                                        {deletePlan.isPending ? (
                                                            <Loader className="size-4 animate-spin" />
                                                        ) : (
                                                            <Trash className="size-4" />
                                                        )}
                                                    </Button>
                                                </AlertDialogTrigger>

                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>
                                                            Delete investment plan?
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action cannot be undone. This will
                                                            permanently delete{" "}
                                                            <span className="font-medium capitalize">
                                                                {p.title}
                                                            </span>
                                                            .
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>

                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>
                                                            Cancel
                                                        </AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => handleDelete(p._id)} className="bg-destructive hover:bg-destructive/90">
                                                            Delete plan
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </div>

                                    {/* Plan metrics */}
                                    <div className="gap-2 grid grid-cols-2 sm:grid-cols-3">
                                        <div className="bg-muted/40 p-2.5 border border-border/60 rounded-lg">
                                            <p className="text-[11px] text-muted-foreground">
                                                ROI
                                            </p>
                                            <p className="mt-0.5 font-semibold text-sm">
                                                {p.roi}%
                                            </p>
                                        </div>

                                        <div className="bg-muted/40 p-2.5 border border-border/60 rounded-lg">
                                            <p className="text-[11px] text-muted-foreground">
                                                Duration
                                            </p>
                                            <p className="mt-0.5 font-semibold text-sm">
                                                {p.durationDays} days
                                            </p>
                                        </div>

                                        <div className="col-span-2 sm:col-span-1 bg-muted/40 p-2.5 border border-border/60 rounded-lg">
                                            <p className="text-[11px] text-muted-foreground">
                                                Range
                                            </p>
                                            <p className="mt-0.5 font-semibold text-sm truncate">
                                                {formatCurrency(p.minValue)} –{" "}
                                                {formatCurrency(p.maxValue)}
                                            </p>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="p-4 pt-1">
                                    {/* Investment range */}
                                    <div className="bg-card p-3 md:p-4 border border-border rounded-xl">
                                        <div className="flex justify-between items-center gap-4">
                                            <div>
                                                <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                                                    Minimum investment
                                                </p>

                                                <p className="mt-1 font-semibold text-sm md:text-base">
                                                    {formatCurrency(p.minValue)}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-[11px] text-muted-foreground uppercase tracking-wide">
                                                    Maximum investment
                                                </p>

                                                <p className="mt-1 font-semibold text-sm md:text-base">
                                                    {formatCurrency(p.maxValue)}
                                                </p>
                                            </div>
                                        </div>

                                        <Separator className="my-3" />

                                        <div className="flex justify-between items-center gap-3">
                                            <span className="text-muted-foreground text-xs">
                                                Last updated
                                            </span>

                                            <span className="font-medium text-xs">
                                                {formatDate(p.updatedAt)}
                                            </span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Edit dialog */}
            <Dialog open={!!active} onOpenChange={(open) => (!open ? setActive(null) : null)}>
                <DialogContent className="bg-card border-border text-card-foreground">
                    <DialogHeader>
                        <DialogTitle>Edit Plan</DialogTitle>
                        <DialogDescription className="text-muted-foreground">
                            Plan ID: <span className="text-foreground/80">{active?._id}</span>
                        </DialogDescription>
                    </DialogHeader>

                    <div className="gap-4 grid md:grid-cols-2">
                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" className="bg-background" value={newValue?.title ?? active?.title ?? ""}
                                onChange={(e) => setNewValues((d) => ({ ...d, title: e.target.value }))} />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="description">Description</Label>
                            <textarea placeholder="Enter Description" id="description" className={
                                cn("bg-background p-2 border border-border focus:border-accent rounded-md outline-0 w-full h-28 resize-none",
                                    "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                                    "placeholder:text-[11px] md:placeholder:text-xs xl:placeholder:text-sm",
                                )} value={newValue?.description ?? active?.description ?? ""}
                                onChange={(e) => setNewValues((d) => ({ ...d, description: e.target.value }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="roi">ROI (%)</Label>
                            <Input id="roi" className="bg-background" inputMode="decimal" value={newValue?.roi ?? active?.roi ?? 0}
                                onChange={(e) => setNewValues((d) => ({ ...d, roi: toNumberSafe(e.target.value) }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="minValue">Min Value</Label>
                            <Input id="minValue" className="bg-background" inputMode="numeric" value={newValue?.minValue ?? active?.minValue ?? 0}
                                onChange={(e) => setNewValues((d) => ({ ...d, minValue: toNumberSafe(e.target.value) }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="maxValue">Max Value</Label>
                            <Input id="maxValue" className="bg-background" inputMode="numeric" value={newValue?.maxValue ?? active?.maxValue ?? 0}
                                onChange={(e) => setNewValues((d) => ({ ...d, maxValue: toNumberSafe(e.target.value) }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="durationDays">Duration (days)</Label>
                            <Input id="durationDays" className="bg-background" inputMode="numeric" value={newValue?.durationDays ?? active?.durationDays ?? 1}
                                onChange={(e) => setNewValues((d) => ({ ...d, durationDays: toNumberSafe(e.target.value) }))} />
                        </div>
                    </div>

                    <DialogFooter className="gap-2">
                        <Button type="button" variant="outline" onClick={cancel} disabled={updatePlan.isPending}>
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleEdit} disabled={updatePlan.isPending} className="bg-primary text-primary-foreground">
                            {updatePlan.isPending ? <>Saving...<Loader className="inline ml-2 size-4" /> </> : "Save changes"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </section>
    );
}