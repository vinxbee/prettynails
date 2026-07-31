/*  Booking form — uses services and timeSlots from data.js  */

function todayStr() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function BookingForm({ onSubmit }) {
    const [form, setForm] = useState({
        name: '', phone: '', email: '',
        service: '', date: '', time: '', notes: '',
    });
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState(false);

    function set(field, val) {
        setForm(prev => ({ ...prev, [field]: val }));
    }

    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = 'Name is required.';
        if (!form.phone.trim()) e.phone = 'Phone is required.';
        else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim()))
            e.phone = 'Enter a valid phone number.';
        if (!form.email.trim()) e.email = 'Email is required.';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
            e.email = 'Enter a valid email.';
        if (!form.service) e.service = 'Pick a service.';
        if (!form.date) e.date = 'Choose a date.';
        if (!form.time) e.time = 'Choose a time.';
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function handleSubmit(ev) {
        ev.preventDefault();
        setTouched(true);
        if (!validate()) return;
        const picked = services.find(s => s.name === form.service);
        onSubmit({ ...form, serviceInfo: picked });
    }

    // shared input styling
    const base = 'w-full px-4 py-3 rounded-xl border text-sm text-espresso placeholder:text-taupe/50 focus:outline-none focus:ring-2 focus:ring-blush/40 focus:border-blush transition-all';
    const ok = 'border-sand';
    const bad = 'border-red-300';

    function cls(field) {
        return base + ' ' + (touched && errors[field] ? bad : ok);
    }

    return (
        <section id="booking" className="max-w-2xl mx-auto px-6 py-16 md:py-24">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-3">
                Book an Appointment
            </h2>
            <p className="text-clay mb-10">
                Fill this out and we'll get back to you to confirm.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-clay mb-1.5">
                        Full name
                    </label>
                    <input
                        id="name" type="text" placeholder="Maria Santos"
                        value={form.name} onChange={e => set('name', e.target.value)}
                        className={cls('name')}
                    />
                    {touched && errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-clay mb-1.5">
                            Phone number
                        </label>
                        <input
                            id="phone" type="tel" placeholder="0917 123 4567"
                            value={form.phone} onChange={e => set('phone', e.target.value)}
                            className={cls('phone')}
                        />
                        {touched && errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-clay mb-1.5">
                            Email
                        </label>
                        <input
                            id="email" type="email" placeholder="maria@email.com"
                            value={form.email} onChange={e => set('email', e.target.value)}
                            className={cls('email')}
                        />
                        {touched && errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>
                </div>

                <div>
                    <label htmlFor="service" className="block text-sm font-medium text-clay mb-1.5">
                        Service
                    </label>
                    <select
                        id="service" value={form.service}
                        onChange={e => set('service', e.target.value)}
                        className={cls('service') + (!form.service ? ' text-taupe/50' : '')}
                    >
                        <option value="">Choose one...</option>
                        {services.map(s => (
                            <option key={s.name} value={s.name}>
                                {s.name} — ₱{s.price}
                            </option>
                        ))}
                    </select>
                    {touched && errors.service && <p className="text-red-500 text-xs mt-1">{errors.service}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                        <label htmlFor="date" className="block text-sm font-medium text-clay mb-1.5">
                            Date
                        </label>
                        <input
                            id="date" type="date" min={todayStr()}
                            value={form.date} onChange={e => set('date', e.target.value)}
                            className={cls('date')}
                        />
                        {touched && errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                    </div>
                    <div>
                        <label htmlFor="time" className="block text-sm font-medium text-clay mb-1.5">
                            Time
                        </label>
                        <select
                            id="time" value={form.time}
                            onChange={e => set('time', e.target.value)}
                            className={cls('time') + (!form.time ? ' text-taupe/50' : '')}
                        >
                            <option value="">Choose a slot...</option>
                            {timeSlots.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                        {touched && errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                    </div>
                </div>

                <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-clay mb-1.5">
                        Anything else? <span className="text-taupe font-normal">(optional)</span>
                    </label>
                    <textarea
                        id="notes" rows="3"
                        placeholder="Preferred nail color, design ideas, etc."
                        value={form.notes} onChange={e => set('notes', e.target.value)}
                        className={base + ' ' + ok + ' resize-none'}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-espresso text-cream py-3.5 rounded-xl text-sm font-medium tracking-wide hover:bg-clay transition-colors duration-300 active:scale-[0.99]"
                >
                    Confirm booking
                </button>
            </form>
        </section>
    );
}
