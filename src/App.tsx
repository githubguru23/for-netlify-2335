import Hero from './components/Hero';
import Features from './components/Features';
import BookingForm from './components/BookingForm';
import { useState } from 'react';

function App() {
  const [showBookingForm, setShowBookingForm] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden">
      <Hero onBookCall={() => setShowBookingForm(true)} />
      <Features onBookCall={() => setShowBookingForm(true)} />
      {showBookingForm && <BookingForm onClose={() => setShowBookingForm(false)} />}
    </div>
  );
}

export default App;
