


const Navbar =() =>{
    return(
        <header className="flex items-center justify-between fixed inset-0 top-0 h-28 bg-slate-950 z-50 px-5 md:px-10 max-md:border-b max-md:border-gray-500 my-border">
            <div className="flex items-center gap-3">
                    <img src="logo.png"  alt="logo" className="w-16 h-16 rounded-md" />
                    <h2 className="font-bold text-2xl md:text-3xl">

                        <span>Vision </span>
                        <span className="border-b-2 border-gray-400">Meet</span>
                    </h2>
            </div>

            <nav className="max-lg:hidden flex items-center gap-7 text-xl">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                {/*<a href="#testimonial">Testimonial</a> */}
            </nav>
        </header>
    )
}

export default Navbar