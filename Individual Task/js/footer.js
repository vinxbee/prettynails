/*
   Footer — contact info and business hours.
   Replace the placeholder address, phone, and email with real ones.
*/

function Footer() {
    return (
        <footer className="bg-espresso text-cream/70 mt-20">
            <div className="max-w-4xl mx-auto px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div>
                        <h3 className="font-serif text-xl font-semibold text-cream mb-3">
                            Pretty<span className="text-blush italic font-normal">Nails</span> Booking
                        </h3>
                        <p className="text-cream/50 text-sm leading-relaxed">
                            Your neighborhood nail spot.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-cream text-sm font-semibold mb-3 uppercase tracking-wider">
                            Contact
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li>123 Sampaguita St., Brgy. Centro</li>
                            <li>Your City, Philippines</li>
                            <li>0917 123 4567</li>
                            <li>hello@prettynails.ph</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-cream text-sm font-semibold mb-3 uppercase tracking-wider">
                            Hours
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex justify-between">
                                <span>Mon – Sat</span>
                                <span className="text-cream">9 AM – 6 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span className="text-cream/40">Closed</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-cream/10 mt-10 pt-6 text-center text-cream/30 text-xs">
                    &copy; {new Date().getFullYear()} PrettyNails Booking
                </div>
            </div>
        </footer>
    );
}
