// components/SettingsPage.tsx
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear session (mock)
    navigate('/');
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Settings</h2>
      <div className="space-y-4">
        <div>
          <label className="block mb-1 text-sm font-medium text-gray-700">Preferred Language</label>
          <select className="w-full border p-2 rounded-md">
            <option>English</option>
            <option>Mandarin</option>
          </select>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 bg-red-500 text-white px-6 py-2 rounded-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;