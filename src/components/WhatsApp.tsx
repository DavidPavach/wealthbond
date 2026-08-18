import { motion } from "framer-motion";

// Icons
import { Whatsapp } from "iconsax-reactjs";

const WHATSAPP_URL = "https://wa.me/48725954149?text=Hello,%20I%20have%20a%20question%20about%20your%20service";

export default function WhatsApp() {
    return (
        <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            drag
            dragMomentum={false}
            dragElastic={0.08}
            whileDrag={{
                scale: 1.08,
                cursor: "grabbing",
            }}
            whileHover={{
                scale: 1.05,
            }}
            initial={{
                x: 0,
                y: 0,
            }}
            className="bottom-25 left-6 z-[9999] fixed flex justify-center items-center bg-[#25D366] shadow-lg rounded-full size-10 xl:size-12 text-white touch-none cursor-grab md:size11"
            aria-label="Contact us on WhatsApp"
        >
            <Whatsapp className="size-5 md:size-5.5 xl:size-6" variant="Bold" />
        </motion.a>
    );
}