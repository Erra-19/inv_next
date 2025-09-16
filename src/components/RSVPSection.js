"use client";
import { useState } from "react";

export default function RSVPSection() {
  const [name, setName] = useState("");
  const [isAttending, setIsAttending] = useState(true);
  const [status, setStatus] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('Submitting...');

    try {
      const response = await fetch('http://localhost:1337/api/rsvps', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: {
            name: name,
            is_attending: isAttending,
          },
        }),
      });

      if (response.ok) {
        setStatus('Thank you for your RSVP!');
        setName('');
      } else {
        setStatus('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('An error occurred. Please try again.');
    }
  };

  return (
    <section className="h-screen flex flex-col justify-center items-center text-center p-4">
      <div className="bg-white/80 p-8 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-4xl font-bold text-gray-800">RSVP</h2>
        <form onSubmit={handleSubmit} className="mt-6 text-left">
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
              />
          </div>
          <div className="mb-6">
            <span className="block text-gray-700 font-semibold mb-2">Will you be Attending?</span>
            <div className="flex items-center mt-2">
              <label className="mr-6 flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="attending"
                  checked={isAttending === true}
                  onChange={() => setIsAttending(true)}
                  className="mr-2"
                  />
                <p className="text-black">Yes, I'll be there!</p>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="attending"
                  checked={isAttending === false}
                  onChange={() => setIsAttending(false)}
                  className="mr-2"
                  />
                <p className="text-black">No, I can't make it</p>
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
            disabled={status === `Submitting...`}
          >
            { status === `Submitting...` ? `Sending...` : `Submit RSVP`}
          </button>
        </form>
        {status && <p className="mt-4 text-gray-700">{status}</p>}
      </div>
    </section>
  );
}