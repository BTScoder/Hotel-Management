import { useState } from "react"

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <>
            <nav className="relative flex lg:h-full w-full flex-col items-start px-4 py-4 lg:border-r lg:border-neutral-400 lg:px-5">

                {/* Logo Div */}
                <div className="flex w-full items-center justify-between lg:mb-4">
                    <img src="/images/logo.svg" alt="logo" />
                    <button
                        type="button"
                        className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-400 lg:hidden"
                        aria-label="Close menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <img src={menuOpen ? "/images/icon-close.svg" : "/images/icon-menu.svg"} alt="" />
                    </button>
                </div>

                <div className="my-4 h-[0.4px] w-full bg-neutral-400 lg:mb-4" />

                {/* Navbar items */}
                <div className={`lg:h-full h-screen w-full flex flex-col transition-all duration-150 ease-in-out lg:block ${menuOpen ? " z-50 bg-neutral-100" : "hidden max-h-0 lg:block"}`} >

                    <ul className="w-full space-y-1 px-0 lg:px-4 *:cursor-pointer  ">
                        <li className="flex items-center justify-between gap-2 px-3 py-3 rounded-xl bg-white text-neutral-800 font-semibold" >
                            <div className="flex items-center gap-3">
                                <img src="/images/icon-bed.svg" alt="" />
                                <span>Your stay</span>
                            </div>
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-700 text-[10px] leading-none text-white">1</span>
                        </li>
                        <li className="flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-700 font-semibold transition-colors duration-150 hover:bg-white" >
                            <img src="/images/icon-house.svg" alt="" />
                            <span>The house</span>
                        </li>
                        <li className="flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-700 font-semibold transition-colors duration-150 hover:bg-white" >
                            <img src="/images/icon-pin.svg" alt="" />
                            <span>Around town</span>
                        </li>
                        <li className="flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-700 font-semibold transition-colors duration-150 hover:bg-white" >
                            <img src="/images/icon-breakfast-outline.svg" alt="" />
                            <span>Breakfast</span>
                        </li>
                        <li className="flex items-center gap-3 px-3 py-3 rounded-xl text-neutral-700 font-semibold transition-colors duration-150 hover:bg-white" >
                            <img src="/images/icon-mail.svg" alt="" />
                            <span>Messages</span>
                        </li>
                    </ul>


                    {/* Navbar bottom */}
                    <div className="mt-auto w-full px-0 pb-3 pt-10 lg:absolute lg:bottom-0 lg:left-0 lg:px-3">
                        <div className="relative overflow-hidden bg-sun-300 rounded-2xl p-3">
                            <img src="/images/icon-weather.svg" alt="" className="absolute -top-7 -right-3" />
                            <div className="space-y-2">

                                <p className="font-mono tracking-widest uppercase text-sm text-neutral-700">Today in Cassis</p>
                                <p className="text-4xl font-fraunces ">27 °</p>
                                <p className="text-sm text-neutral-800">Sunny . light breeze</p>
                            </div>
                        </div>

                        <div className="border-t border-dashed border-white/40 mb-6 " />
                        <div className="font-mono uppercase text-neutral-800 text-sm space-y-3">
                            <p>EST . 1987</p>
                            <div className="space-y-1">
                                <p>Maison Soliel . 12 rue des</p>
                                <p>Oliviers . Cassis</p>
                            </div>
                            <p>© 2026 Maison Soliel</p>
                        </div>

                    </div>
                </div>
            </nav>
        </>
    )
}

export default NavBar