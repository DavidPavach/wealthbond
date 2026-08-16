import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "react-fox-toast";
import { useState } from "react";

// Services, Hooks
import { useUserKyc } from "@/services/mutations.service"
import { useKycForm } from "@/Hooks/useKycForm";
import { useS3Upload } from "@/Hooks/useS3Upload";
import { useAuthFlow } from "@/stores/authFlow";

// Components
import ProgressHeader from "./ProgressHeader";
import StepActions from "./StepActions";
import PersonalInfoStep from "./PersonalInfo";
import FrontIdStep from "./FrontIdSetup";
import { BackIdStep } from "./BackStepId";
import ReviewStep from "./ReviewStep";

export default function KycForm() {

    const [isUploading, setIsUploading] = useState<boolean>(false);
    const navigate = useNavigate();
    const kyc = useUserKyc();
    const form = useKycForm();

    const { uploadFiles } = useS3Upload();
    const { endVerification } = useAuthFlow();

    const submit = async () => {
        if (!form.validateStep()) {
            return toast.error("Kindly correct and fill all Fields");
        }

        if (!form.frontImage || !form.backImage) {
            return toast.error("Kindly select your ID images");
        }

        setIsUploading(true);

        try {
            const { urls } = await uploadFiles([
                form.frontImage,
                form.backImage,
            ]);

            if (urls.length !== 2) {
                throw new Error("Failed to upload ID images.");
            }

            const payload: KycPayload = {
                gender: form.gender,
                images: urls,
                idType: form.idType,
            };

            await kyc.mutateAsync(payload);

            // End Verification and return a toast
            endVerification()
            toast.success(
                "Your identity has been successfully submitted and is pending approval!",
            );

            setIsUploading(false);
            navigate({ to: "/success" });
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            setIsUploading(false);
            console.error("KYC submission failed:", error);

            const message =
                error?.response?.data?.message ||
                error?.message ||
                "Submission failed. Please review the information you submitted and try again.";

            toast.error(message, {
                isCloseBtn: true,
            });
        }
    };

    return (
        <div className="bg-card shadow mx-auto p-4 rounded-xl max-w-xl">
            <ProgressHeader step={form.step} onSkip={() => navigate({ to: "/skip" })} />

            <AnimatePresence mode="wait">
                <motion.div key={form.step}>
                    {form.step === 1 && <PersonalInfoStep {...form} />}
                    {form.step === 2 && <FrontIdStep {...form} />}
                    {form.step === 3 && <BackIdStep {...form} />}
                    {form.step === 4 && <ReviewStep {...form} />}
                </motion.div>
            </AnimatePresence>

            <StepActions step={form.step} onNext={() => form.validateStep() && form.next()} onBack={form.back} onSubmit={submit} loading={isUploading || kyc.isPending} />
        </div>
    )
}
