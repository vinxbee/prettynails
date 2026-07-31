/*  App — puts everything together and manages booking state  */

function App() {
    const [booking, setBooking] = useState(null);

    function handleBooking(data) {
        setBooking(data);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <div className="min-h-screen">
            {booking ? (
                <Confirmation booking={booking} onReset={() => setBooking(null)} />
            ) : (
                <>
                    <Hero />
                    <Services />
                    <BookingForm onSubmit={handleBooking} />
                </>
            )}
            <Footer />
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
