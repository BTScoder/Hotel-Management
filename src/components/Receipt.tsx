import { motion } from "framer-motion"
function Receipt() {

    const item = {
        hidden: { x: 0 },
        hovered: {
            x: -130,
            rotate: 8,
            transition: {
                duration: 0.2
            }
        }
    }
    return (
        <motion.div className="-mt-2 -z-10  lg:z-10 -rotate-3 lg:w-96 lg:mt-0  w-full bg-white rounded-2xl py-5 px-5 shadow-bottom mb-10"
            variants={item}
        >
            <div className="flex justify-between">
                <div>
                    <p className="font-mono uppercase text-gray-600 text-sm">Receipt</p>
                    <p className="font-fraunces text-2xl">Your Stay</p>
                </div>

                <div className="font-mono uppercase text-neutral-700 text-end">
                    <p><span className="text-xs font-sans">No</span> MS-2026</p>
                    <p>0421-AH</p>
                </div>
            </div>

            <p className="border-t border-dashed border-gray-400 my-3" />
            <div className="flex justify-between items-center px-3" >
                <div className="space-y-3 text-center">
                    <p className="font-mono text-neutral-600 uppercase text-sm">Check In</p>
                    <div className="space-y-2">
                        <p className="text-3xl font-fraunces">25 Apr</p>
                        <p className="text-neutral-600 text-sm font-semibold">Saturday . 15:00</p>
                    </div>
                </div>
                <div className="space-y-3 text-center">
                    <p className="font-mono text-neutral-600 uppercase text-sm">Check Out</p>
                    <div className="space-y-2">
                        <p className="text-3xl font-fraunces">29 Apr</p>
                        <p className="text-neutral-600 text-sm font-semibold">Wednesday . 11:00</p>
                    </div>
                </div>
            </div>

            <p className="border-t border-dashed border-gray-400 my-3" />

            <div className="space-y-2 *:text-sm">
                <p className="flex items-center justify-between font-semibold text-neutral-900">
                    <span>Room . La Garrigue x 4 nights</span>
                    <span className="">€400.00</span>
                </p>
                <p className="flex items-center justify-between font-semibold text-neutral-900">
                    <span>Brakfast x 2 guests</span>
                    <span className="">€400.00</span>
                </p>
                <p className="flex items-center justify-between font-semibold text-neutral-600">
                    <span>Tourist tax</span>
                    <span className="">€400.00</span>
                </p>
            </div>

            <p className="border-t border-neutral-900 my-3" />


            <div className="flex items-center justify-between mb-4">
                <p className="font-mono tracking-widest text-neutral-700 uppercase">Total paid</p>
                <p className="text-2xl font-fraunces">€ 730.40</p>
            </div>

            <div className="flex items-center justify-between">
                <p className="font-mono text-sm tracking-widest text-neutral-700 uppercase">Paid . Wise . GBP</p>

                <img src="/images/icon-barcode.svg" alt="" />
            </div>
        </motion.div>
    )
}

export default Receipt