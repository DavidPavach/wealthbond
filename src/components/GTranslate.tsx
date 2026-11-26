import { useEffect } from "react";

declare global {
    interface Window {
        gtranslateSettings?: {
            default_language: string;
            native_language_names: boolean;
            detect_browser_language: boolean;
            wrapper_selector: string;
            flag_style: string;
        };
    }
}

export default function GTranslate() {
    useEffect(() => {
        // GTranslate configuration
        window.gtranslateSettings = {
            default_language: "en",
            native_language_names: true,
            detect_browser_language: true,
            wrapper_selector: ".gtranslate_wrapper",
            flag_style: "3d",
        };

        // Prevent duplicate script injection
        const scriptId = "gtranslate-script";

        if (!document.getElementById(scriptId)) {
            const script = document.createElement("script");

            script.id = scriptId;
            script.src = "https://cdn.gtranslate.net/widgets/latest/float.js";
            script.defer = true;

            document.body.appendChild(script);
        }
    }, []);

    return <div className="gtranslate_wrapper" />;
}
