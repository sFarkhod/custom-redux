import React from "react";
import Navbar from "./components/Navbar";
import UserTable from "./components/UserTable";
import { store } from "./store/store";
import { generateUser } from "./utils/generateUser";
import { UserDetailsModal } from "./components/UserDetailsModal";

function App() {
  const [users, setUsers] = React.useState(store.getState().users);

  const [selectedUser, setSelectedUser] = React.useState<any>(null);

  React.useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setUsers(store.getState().users);
    });

    return () => unsubscribe();
  }, []);

  // handlers
  const handleAddUser = () => {
    const user = generateUser();

    store.dispatch({
      type: "ADD_USER",
      payload: user,
    });
  };
  const handleDeleteUser = (id: any, e: React.MouseEvent) => {
    e.stopPropagation();
    store.dispatch({ type: "DELETE_USER", payload: id });
  };
  const handleSaveAddress = (userId: number, newAddress: string) => {
    const state = store.getState();

    const user = state.users.find((u: any) => u.id === userId);

    if (!user) return;

    store.dispatch({
      type: "UPDATE_USER",
      payload: {
        ...user,
        address: newAddress,
      },
    });

    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar handleAddUser={handleAddUser} />
      <main className="mx-auto p-8">
        <UserTable
          users={users}
          setSelectedUser={setSelectedUser}
          handleDeleteUser={handleDeleteUser}
        />
      </main>

      {selectedUser && (
        <UserDetailsModal
          user={selectedUser}
          isOpen={!!selectedUser}
          onClose={() => setSelectedUser(null)}
          onSave={handleSaveAddress}
        />
      )}
    </div>
  );
}

export default App;
