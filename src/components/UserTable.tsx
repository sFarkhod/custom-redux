import { DeleteOutlined } from "@ant-design/icons";

type Props = {
  users: any[];
  setSelectedUser: React.Dispatch<React.SetStateAction<any>>;
  handleDeleteUser: (id: any, e: React.MouseEvent<HTMLButtonElement>) => void;
};

export default function UserTable({
  users,
  setSelectedUser,
  handleDeleteUser,
}: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="px-6 py-3.5 text-left text-sm text-gray-600">
              Username
            </th>
            <th className="px-6 py-3.5 text-left text-sm text-gray-600">
              Name
            </th>
            <th className="px-6 py-3.5 text-left text-sm text-gray-600">
              Email
            </th>
            <th className="px-6 py-3.5 text-left text-sm text-gray-600">
              Address
            </th>
            <th className="px-6 py-3.5 text-left text-sm text-gray-600">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              onClick={() => setSelectedUser(user)}
              className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
            >
              <td className="px-6 py-4 text-gray-900">{user.username}</td>
              <td className="px-6 py-4 text-gray-900">{user.name}</td>
              <td className="px-6 py-4 text-gray-600">{user.email}</td>
              <td className="px-6 py-4 text-gray-600">{user.address}</td>
              <td className="px-6 py-4">
                <button
                  onClick={(e) => handleDeleteUser(user.id, e)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  aria-label="Delete user"
                >
                  <DeleteOutlined className="w-4.5 h-4.5" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
