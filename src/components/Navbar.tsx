import { UserAddOutlined } from "@ant-design/icons";

type Props = {
  handleAddUser: () => void;
};

export default function Navbar({ handleAddUser }: Props) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl text-gray-900">User Management Dashboard</h1>
          <button
            onClick={handleAddUser}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg cursor-pointer"
          >
            <UserAddOutlined className="w-5 h-5" />
            Add User
          </button>
        </div>
      </div>
    </header>
  );
}
