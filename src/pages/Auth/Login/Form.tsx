import { useState } from "react";
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UAParser } from 'ua-parser-js';
import { toast } from "react-fox-toast";
import { useNavigate } from "@tanstack/react-router";

// Schemas, Libs, Utils and Services
import { authSchema, type AuthInput } from "@/schemas/auth.schema";
import { setId } from "@/lib/token";
import { useAuthUser } from "@/services/mutations.service";

// Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ErrorText from "@/components/ErrorText";

// Icons
import { Eye, EyeClosed, Loader } from "lucide-react";

export default function Form() {

    const [show, setShow] = useState<boolean>(false);
    const [rememberMe, setRememberMe] = useState<boolean>(false);
    const navigate = useNavigate();
    const parser = new UAParser();

    // Data validation with Zod and React Hook Form
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<AuthInput>({
        resolver: zodResolver(authSchema),
        reValidateMode: "onBlur"
    });

    const values = watch();

    const toggleShow = () => setShow((prev) => !prev);
    const toggleRememberMe = () => setRememberMe((prev) => !prev);

    const result = parser.getResult();

    const device = {
        ua: navigator.userAgent,
        type: result.device.type,
        os: result.os.name,
        browser: result.browser.name,
    };

    // Form submission handler
    const authUser = useAuthUser();
    const onSubmit: SubmitHandler<AuthInput> = async (data) => {

        const formData = { ...data, device }

        authUser.mutate({ ...formData, rememberMe }, {
            onSuccess: (response) => {
                setId(response.data.id)
                toast.success(response.data.message || "Your account was authenticated successfully!");
                reset();
                navigate({ to: '/dashboard' });
            },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onError: (error: any) => {
                const message = error?.response?.data?.message || "Authentication failed. Please check your credentials.";
                toast.error(message);
            },
        });
    }

    return (
        <main className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="identifier">
                        Email Address or Username
                    </Label>
                    <div>
                        <Input id="identifier" type="text" placeholder="Email Address or Username" {...register("identifier")}
                            className="border-border text-foreground" disabled={authUser.isPending} />
                        {errors.identifier && <ErrorText message={errors.identifier.message} />}
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className="text-foreground">
                        Password
                    </Label>
                    <div className="relative">
                        <Input id="password" type={`${show ? "text" : "password"}`} placeholder="••••••••••••" {...register("password")}
                            className="border-border text-foreground placeholder:text-muted-foreground" disabled={authUser.isPending} />
                        {errors.password && <ErrorText message={errors.password.message} />}
                        {values.password &&
                            <div className='top-3 right-4 absolute cursor-pointer' onClick={toggleShow}>
                                {show ? <Eye size={16} /> : <EyeClosed size={16} />}
                            </div>
                        }
                    </div>
                </div>

                <label htmlFor="agreement" className="group flex items-center gap-x-3 cursor-pointer">
                    <button type="button" onClick={toggleRememberMe}
                        className={`mt-0.5 size-5 rounded-sm border-2 flex items-center justify-center shrink-0 cursor-pointer transition-all 
                                ${rememberMe ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"}`}>
                        {rememberMe && (
                            <svg className="size-3 text-primary-foreground" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                                <title>rememberMe</title>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </button>
                    <p onClick={toggleRememberMe}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleRememberMe(); }
                        }} className="mt-1 text-[11px] text-muted-foreground md:text-xs xl:text-sm leading-relaxed">
                        Remember Me
                    </p>
                </label>

                <Button type="submit" disabled={authUser.isPending} className="bg-primary hover:bg-accent py-3 w-full font-semibold text-primary-foreground uppercase duration-300 hover:text-accent-foreground">
                    {authUser.isPending ? <span className="flex items-center gap-x-1"><Loader className="size-4 md:size-5 xl:size-6 animate-spin" /> Signing In...</span> : "Sign In"}
                </Button>
            </form>
        </main>
    )
}
