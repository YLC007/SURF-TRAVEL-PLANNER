// components/ErrorModal.tsx
import { useNavigate } from 'react-router-dom';

const ErrorModal = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl max-w-sm w-full">
        <h3 className="text-lg font-bold mb-4 text-red-600">Oops! Something went wrong.</h3>
        <p className="mb-4 text-gray-600">Please try again or return to chat.</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate('/chat')}
            className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            Back
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorModal;