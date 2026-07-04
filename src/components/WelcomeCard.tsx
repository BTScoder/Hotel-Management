import { motion } from "framer-motion"
function WelcomeCard() {
    const item = {
        hidden: { x: 0 },
        hovered: {
            x: 100,
            rotate: -8
            , transition: {
                duration: 0.2
            }
        }
    }
    return (
        <motion.div className="bg-linear-to-tr py-6 px-5 from-[#9f3a1a] via-terracotta-600 via-55% to-terracotta-400 to-100% w-full lg:w-96 shadow-bottom rotate-3 rounded-2xl z-20 shadow-terracotta-400 lg:-ms-10"
            variants={item}
        >
            <div className="border-t border-dashed border-white/40 mb-6" />
            <div className="flex  justify-between ">
                <p className="font-mono text-xs text-white uppercase">Welcome card</p>
                <img src="/images/icon-sun.svg" alt="" />
            </div>
            <p className="text-2xl font-fraunces italic text-sun-200 mb-4">A note from yout host, </p>
            <p className="text-4xl text-white italic  font-fraunces mb-4">Margaux.</p>

            <p className="text-gray-200 text-xs leading-7 font-sans ">We are so glad you're coming. The shutters will be open, the lemonade cold, and the cat -Poivre- pretending not to notice you.</p>

            <div className="mt-14 space-y-3">
                <p className="text-xs font-mono text-white uppercase">Room</p>
                <p className="text-2xl font-fraunces text-white ">La Garrigue</p>
            </div>
        </motion.div>
    )
}

export default WelcomeCard;




