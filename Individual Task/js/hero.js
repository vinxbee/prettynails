/*  Hero section  */

function Hero() {
    return (
        <section className="max-w-4xl mx-auto px-6 pt-20 pb-16 md:pt-32 md:pb-24">
            <p className="text-taupe tracking-widest uppercase text-xs mb-6 font-medium">
                Nail Salon &amp; Studio
            </p>
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-6">
                Pretty<span className="text-blush italic font-normal">Nails</span> Booking
            </h1>
            <p className="text-clay text-lg md:text-xl max-w-md leading-relaxed mb-10">
                A little place to sit back, relax, and walk out with nails you'll love.
            </p>
            <a
                href="#booking"
                className="inline-block bg-espresso text-cream px-7 py-3.5 rounded-full text-sm font-medium tracking-wide hover:bg-clay transition-colors duration-300"
            >
                Book an appointment
            </a>
        </section>
    );
}
