import React from 'react'
import SplitText from "../pages/SplitText";
import { useLocation } from 'react-router-dom';



const Navbar = () => {


    const data = useLocation();

    const handleAnimationComplete = () => {
        console.log("Animation finished!");
    };

    return (
        <div>

            <nav className='flex items-center justify-around bg-white text-black py-2'>
                <div className="flex items-center justify-center gap-3">
                    <img
                        src="/assets/wired-lineal-21-avatar-hover-jumping.gif"
                        alt="avatar"
                        className="w-12 h-12 rounded-full p-1.5 bg-gradient-to-r from-[#8E2DE2] to-[#FF00C7]  hover:scale-110 transition-transform duration-300"
                    />

                    <SplitText
                        text={`Hello, ${data.state?.user || "Guest" } 👋 `}
                        className="text-3xl font-['Bubblegum_Sans',_sans-serif] bg-gradient-to-r from-[#FFD966] to-[#FFA500] bg-clip-text drop-shadow-[1px_1px_2px_rgba(0,0,0,0.2)]"
                        delay={100}
                        duration={0.6}
                        ease="power3.out"
                        splitType="chars"
                        from={{ opacity: 0, y: 40 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="-100px"
                        textAlign="center"
                        onLetterAnimationComplete={handleAnimationComplete}
                    />
                </div>

                <div className='bg-gradient-to-r from-[#8E2DE2] to-[#FF00C7] bg-clip rounded-full'>
                    <h2 className='text-4xl font-bold text-[#FFD966] py-1 pb-2 px-8   font-["jaini",_system-ui]'>CRUD~Application</h2>
                </div>
            </nav>

        </div>
    )
}

export default Navbar