
function Intro() {
    return (
        <section className="mb-13 lg:flex lg:items-center lg:justify-between">
            <div >
                <p className="font-mono font-extralight text-neutral-700 uppercase
            flex items-center gap-6 mb-3">
                    <span>Booking</span>
                    <span className="mb-2">.</span>
                    <span>Confirmed</span>

                </p>

                <p className="font-fraunces text-5xl mb-8" >
                    <span>Bienvenue, </span>
                    <span className="text-terracotta-700 italic">Lucia</span>
                </p>
            </div>

            <div className="flex items-center justify-center gap-10 lg:gap-4">
                <button className="px-12 lg:px-6 py-2 rounded-4xl border-2 border-neutral-300 font-semibold cursor-pointer hover:bg-neutral-200 transition-all duration-150">Print receipt</button>
                <button className="px-12 lg:px-6 py-2 bg-neutral-950 text-white rounded-4xl border border-neutral-500 font-semibold cursor-pointer">Add to Calendar</button>
            </div>
        </section>
    )
}

export default Intro