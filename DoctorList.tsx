import { useState } from 'react';
import { Link } from 'react-router-dom';
import { doctorsData } from '../data/doctorsData';

export default function DoctorList() {
  const [search, setSearch] = useState('');
  const filteredDoctors = doctorsData.filter(
    doc =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization..."
        className="border px-4 py-2 mb-4 w-full"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredDoctors.map(doctor => (
          <div key={doctor.id} className="border rounded-lg p-4 shadow">
            <img src={doctor.image} alt={doctor.name} className="w-full h-40 object-cover rounded-md mb-2" />
            <h2 className="text-lg font-semibold">{doctor.name}</h2>
            <p className="text-sm text-gray-600">{doctor.specialization}</p>
            <p className={`text-sm mt-1 ${doctor.available ? 'text-green-600' : 'text-red-600'}`}>
              {doctor.available ? 'Available' : 'Not Available'}
            </p>
            <Link to={`/doctor/${doctor.id}`} className="block mt-3 text-blue-500 hover:underline">
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
