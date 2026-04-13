import { CloseOutlined } from "@ant-design/icons";
import { useState } from "react";

interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  sex: string;
  birthday: string;
  address: string;
}

interface UserDetailsModalProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
  onSave: (userId: number, newAddress: string) => void;
}

export function UserDetailsModal({
  user,
  isOpen,
  onClose,
  onSave,
}: UserDetailsModalProps) {
  const [address, setAddress] = useState(user.address);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(user.id, address);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg">User Details</h2>
          <button
            onClick={onClose}
            className="flex items-center justify-center cursor-pointer p-1.5 rounded-lg hover:bg-gray-100"
          >
            <CloseOutlined className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="space-y-5">
            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Username
              </label>
              <div className="text-gray-900">{user.username}</div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1.5">Name</label>
              <div className="text-gray-900">{user.name}</div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Email
              </label>
              <div className="text-gray-900">{user.email}</div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1.5">Sex</label>
              <div className="text-gray-900">{user.sex}</div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Birthday
              </label>
              <div className="text-gray-900">{user.birthday}</div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1.5">
                Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 cursor-pointer bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
          >
            Close
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2.5 cursor-pointer bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
