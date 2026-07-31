/*  Confirmation card — shown after a successful booking  */

function DetailRow({ label, value }) {
    return (
        <div className="flex justify-between items-start py-3 border-b border-sand/40 last:border-0">
            <span className="text-taupe text-sm">{label}</span>
            <span className="text-sm font-medium text-right ml-4">{value}</span>
        </div>
    );
}

function Confirmation({ booking, onReset }) {
    function niceDate(str) {
        return new Date(str + 'T00:00:00').toLocaleDateString('en-PH', {
            year: 'numeric', month: 'long', day: 'numeric',
        });
    }

    return (
        <section className="max-w-lg mx-auto px-6 py-24 md:py-36 fade-in">
            <div className="text-center mb-8">
                <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="font-serif text-3xl font-semibold mb-2">You're all set</h2>
                <p className="text-clay">
                    Thanks, {booking.name}. Here's what we have.
                </p>
            </div>

            <div className="bg-white border border-sand/60 rounded-2xl p-6 mb-8">
                <DetailRow label="Service" value={booking.serviceInfo.name} />
                <DetailRow label="Price" value={'₱' + booking.serviceInfo.price} />
                <DetailRow label="Duration" value={booking.serviceInfo.duration} />
                <DetailRow label="Date" value={niceDate(booking.date)} />
                <DetailRow label="Time" value={booking.time} />
                {booking.notes && <DetailRow label="Notes" value={booking.notes} />}
            </div>

            <p className="text-taupe text-sm text-center mb-6">
                We'll text or email you to confirm. If anything changes, just reach out.
            </p>

            <div className="text-center">
                <button
                    onClick={onReset}
                    className="bg-espresso text-cream px-7 py-3 rounded-full text-sm font-medium tracking-wide hover:bg-clay transition-colors duration-300"
                >
                    Book another
                </button>
            </div>
        </section>
    );
}
