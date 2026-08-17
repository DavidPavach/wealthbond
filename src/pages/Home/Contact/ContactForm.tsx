import { useState } from "react";

type FormValues = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

type FieldName = keyof FormValues;

const fields: { name: FieldName; label: string; type: string }[] = [
    { name: "name", label: "Name", type: "text" },
    { name: "email", label: "Email Address", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
    { name: "message", label: "Message", type: "text" },
];

export default function ContactForm() {

    const [values, setValues] = useState<FormValues>({ name: "", email: "", subject: "", message: "" });
    const [sent, setSent] = useState<boolean>(false);

    // Functions
    const submit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();

        setTimeout(() => {
            setSent(false);
        }, 2000);
    };


    if (sent) {
        return (
            <div className="p-12 border hairline">
                <h3 className="font-heading text-xl md:text-2xl xl:text-3xl">Message received.</h3>
                <p className="mt-4 text-muted-foreground">
                    Our Geneva desk will respond to {values.email} within one business day. For urgent matters, message us on
                    WhatsApp.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="space-y-10">
            {fields.map((f) => (
                <div key={f.name}>
                    <label htmlFor={f.name} className="text-muted-foreground smallText">
                        {f.label}
                    </label>
                    <input
                        id={f.name}
                        name={f.name}
                        type={f.type}
                        required
                        value={values[f.name]}
                        onChange={(e) =>
                            setValues({ ...values, [f.name]: e.target.value })
                        }
                        className="bg-transparent mt-3 pb-3 border-0 focus:border-primary border-b outline-none w-full font-heading text-xl md:text-2xl xl:text-3xl hairline"
                    />
                </div>
            ))}

            <div>
                <label htmlFor="message" className="text-muted-foreground smallText">How can we assist?</label>
                <textarea
                    id="message"
                    rows={3}
                    required
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    className="bg-transparent mt-3 pb-3 border-0 focus:border-primary border-b outline-none w-full resize-none hairline"
                />
            </div>
            <button
                type="submit"
                className="bg-primary px-10 py-4 rounded-full font-semibold text-primary-foreground hover:scale-[1.02] transition-transform smallText"
            >
                Send to the Geneva desk
            </button>
        </form>
    );
}