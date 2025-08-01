import { useParams, Link } from 'react-router-dom';
import { doctorsData } from '../data/doctorsData';

export default function DoctorProfile() {
  const { id } = useParams<{ id: string }>();
  const doctor = doctorsData.find(doc => doc.id === id);
  if (!doctor) return <div className="p-6">Loading doctor profile...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctor Profile</h1>
      <div className="border rounded-lg p-4 shadow">
        <img src={doctor.image} alt={doctor.name} className="w-48 h-48 object-cover rounded-md mb-4" />
        <h2 className="text-xl font-semibold">{doctor.name}</h2>
        <p className="text-md text-gray-600">{doctor.specialization}</p>
        <p className={`mt-2 ${doctor.available ? 'text-green-600' : 'text-red-600'}`}>
          {doctor.available ? 'Available for Appointment' : 'Currently Unavailable'}
        </p>
        <Link
          to={`/book/${doctor.id}`}
          className={`mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${
            !doctor.available ? 'pointer-events-none opacity-50' : ''
          }`}
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
}
