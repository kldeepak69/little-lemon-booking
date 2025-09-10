import React from 'react';
import Header from './Components/Header';
import Footer from './Components/Footer';
import BookingForm from './Components/BookingForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <h1>Little Lemon Restaurant Booking</h1>
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
