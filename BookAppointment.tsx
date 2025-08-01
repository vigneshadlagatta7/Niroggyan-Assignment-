import { useState, ChangeEvent, FormEvent } from 'react';
import { useParams } from 'react-router-dom';

export default function BookAppointment() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState({ name: '', email: '', datetime: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name && form.email && form.datetime) {
      setSubmitted(true);
    } else {
      alert('Please fill all fields.');
    }
  };

  if (submitted) {
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold">Appointment Confirmed!</h2>
        <p className="mt-2">Doctor ID: {id}</p>
        <p>Name: {form.name}</p>
        <p>Email: {form.email}</p>
        <p>Date & Time: {form.datetime}</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Book Appointment</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="datetime-local"
          name="datetime"
          value={form.datetime}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Confirm Appointment
        </button>
      </form>
    </div>
  );
}
