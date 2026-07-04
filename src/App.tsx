import { useState } from "react"
import { motion } from "framer-motion"
import Intro from "./components/Intro"
import NavBar from "./components/NavBar"
import Receipt from "./components/Receipt"
import WelcomeCard from "./components/WelcomeCard"


const container = {
  hidden: {},
  hovered: {}
}

function App() {
  const [copied, setCopied] = useState(false)
  const copyPassword = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <section className="min-h-screen w-full bg-neutral-100 -z-5 lg:grid lg:grid-cols-[300px_1fr]">
        <div>
          <NavBar />
        </div>

        <main className="px-4 py-4 lg:py-15 lg:px-15">

          <Intro />

          <section className="px-6 space-y-10 ">
            <motion.div className="lg:flex lg:justify-center lg:items-start lg:gap-10 hover:cursor-grab relative"
              variants={container}
              initial="hidden"
              whileHover="hovered"
            >
              <div className="lg:hidden">
                <WelcomeCard />
              </div>
              <Receipt />
              <div className="hidden lg:block z-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <img src="/images/illustration-sun.svg" alt="" className="w-50 h-50" />
              </div>
              <div className="hidden lg:block">
                <WelcomeCard />
              </div>

            </motion.div>

            <div className="hidden lg:flex lg:justify-center space-x-4 lg:items-center">
              <img src="/images/icon-sparkle.svg" alt="" className="h-3 w-3" />
              <p className="text-sm font-mono uppercase tracking-widest text-neutral-500">Hover to Fan</p>
              <img src="/images/icon-sparkle.svg" alt="" className="h-3 w-3" />
            </div>


            {/* Cards */}
            <div className="space-y-5 lg:grid lg:grid-cols-3 lg:gap-5 lg:space-y-0">
              {/* 1st card */}
              <div className="bg-white shadow-xl p-5 rounded-2xl border-2 border-neutral-300">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="bg-terracotta-700 w-13 h-13 rounded-lg flex items-center justify-center">
                      <img src="/images/icon-key.svg" alt="" className="h-7 w-7" />
                    </div>
                    <p className="text-terracotta-700 font-mono uppercase text-lg tracking-wider">Arrival</p>
                  </div>
                  <p className="font-fraunces text-4xl text-terracotta-700">01</p>
                </div>

                <p className="text-3xl font-fraunces mb-3">Check-in from 15:00</p>
                <p className="text-neutral-500 font-semibold mb-3">Sat, 25 April</p>
                <p className="text-neutral-600 text-sm ">Ring the brass bell by the blue door. If we're at the market, the key is in the terracota pot by the olive tree</p>
              </div>

              {/* 2nd Card */}
              <div className="bg-white shadow-xl p-5 rounded-2xl border-2 border-neutral-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500 w-13 h-13 rounded-lg flex items-center justify-center">
                      <img src="/images/icon-wifi.svg" alt="" className="h-7 w-7" />
                    </div>
                    <p className="text-blue-500 font-mono uppercase text-lg tracking-wider">Wifi</p>
                  </div>
                  <p className="font-fraunces text-4xl text-blue-500">02</p>
                </div>

                <p className="text-3xl font-fraunces mb-1">Le Soleil . Guest</p>
                <p className="text-neutral-500 text-sm font-semibold mb-3">Password below</p>

                <div className="space-y-3">
                  <div className="bg-neutral-200 rounded-xl py-2 px-4 flex items-center justify-between">
                    <p className="font-mono text-sm tracking-widest uppercase text-neutral-600">Network</p>
                    <p className="font-semibold text-xs">Le Soliel . Guest</p>
                  </div>
                  <div className="bg-neutral-200 rounded-xl py-2 px-4 flex items-center justify-between">
                    <p className="font-mono text-sm tracking-widest uppercase text-neutral-600">Password</p>
                    <p className="font-semibold text-xs space-x-3">
                      <span>soliel-2026</span>
                      <span className="inline-block p-1 px-2 border-2 border-neutral-400 text-neutral-500 font-mono uppercase tracking-widest rounded-2xl cursor-pointer"
                        onClick={() => copyPassword('soliel-2026')}
                      >{copied ? 'Copied!' : 'Copy'}</span>
                    </p>
                  </div>
                </div>
              </div>
              {/* End of card 2 */}

              {/* Card 3 */}
              <div className="bg-white shadow-xl p-5 rounded-2xl border-2 border-neutral-300">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="bg-rose-500 w-13 h-13 rounded-lg flex items-center justify-center">
                      <img src="/images/icon-breakfast.svg" alt="" className="h-7 w-7" />
                    </div>
                    <p className="text-rose-500 font-mono uppercase text-lg tracking-wider">Breakfast</p>
                  </div>
                  <p className="font-fraunces text-4xl text-rose-500">03</p>
                </div>

                <p className="text-3xl font-fraunces mb-3">Served 8 - 10:30</p>
                <p className="text-neutral-500 font-semibold mb-3">On the terrace</p>
                <p className="text-neutral-700 text-sm ">Fresh figs, Marseille honey, pain au levain, and espresso. Gluten-free option? Leave a note the night before.</p>
              </div>
            </div>
          </section>
        </main>
      </section>
    </>
  )
}

export default App
