/*  Services section — uses the services array from data.js  */

function Services() {
    return (
        <section className="max-w-4xl mx-auto px-6 py-16 md:py-24">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-3">
                Services &amp; Pricing
            </h2>
            <p className="text-clay mb-12 max-w-md">
                Pick one, or let us know if you want something custom — we'll figure it out.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((s) => (
                    <div
                        key={s.name}
                        className="bg-white border border-sand/60 rounded-2xl p-6 hover:border-taupe/40 transition-colors duration-200"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <h3 className="font-serif text-xl font-semibold">{s.name}</h3>
                            <span className="text-espresso font-semibold whitespace-nowrap ml-4">
                                ₱{s.price}
                            </span>
                        </div>
                        <p className="text-clay text-sm leading-relaxed mb-3">{s.note}</p>
                        <p className="text-taupe text-xs">{s.duration}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
