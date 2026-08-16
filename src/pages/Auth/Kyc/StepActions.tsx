import { Button } from "@/components/ui/button";

export default function StepActions({ step, onNext, onBack, onSubmit, loading }: { step: number, onNext: () => void, onBack: () => void, onSubmit: () => void, loading: boolean }) {
    return (
        <div className="flex justify-between bg-inherit mt-6">
            {step > 1 ? (
                <Button variant="outline" onClick={onBack}>
                    Back
                </Button>
            ) : (
                <div />
            )}

            {step < 4 ? (
                <Button onClick={onNext} className="hover:bg-background border border-primary hover:border-primary hover:text-foreground duration-200">Next</Button>
            ) : (
                <Button onClick={onSubmit} disabled={loading} className="hover:bg-background border border-primary hover:border-primary hover:text-foreground duration-200">
                    {loading ? "Submitting..." : "Submit"}
                </Button>
            )}
        </div>
    )
}
