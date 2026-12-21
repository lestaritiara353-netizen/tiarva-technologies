import { useState } from "react";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";
import type { User, AddUserValues } from "./types/user";

const initialUsers: User[] = [
  {
    id: 1,
    name: "Ani Wijaya",
    email: "ani.wijaya@contoh.com",
    role: "Admin",
    status: "Aktif",
  },
  {
    id: 2,
    name: "Budi Santoso",
    email: "budi.santoso@contoh.com",
    role: "Editor",
    status: "Aktif",
  },
  {
    id: 3,
    name: "Citra Lestari",
    email: "citra.lestari@contoh.com",
    role: "Editor",
    status: "Nonaktif",
  },
  {
    id: 4,
    name: "Dimas Pratama",
    email: "dimas.pratama@contoh.com",
    role: "Viewer",
    status: "Aktif",
  },
  {
    id: 5,
    name: "Eka Putri",
    email: "eka.putri@contoh.com",
    role: "Viewer",
    status: "Aktif",
  },
  {
    id: 6,
    name: "Fajar Nugroho",
    email: "fajar.nugroho@contoh.com",
    role: "Admin",
    status: "Nonaktif",
  },
];

function App() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [showAddUser, setShowAddUser] = useState(false);

  const handleAddUser = (values: AddUserValues) => {
    const newUser: User = {
      id: Date.now(),
      name: values.name,
      email: values.email,
      role: values.role,
      status: values.active ? "Aktif" : "Nonaktif",
    };

    setUsers((currentUsers) => [...currentUsers, newUser]);
    setShowAddUser(false);
  };

  return (
    <>
      {showAddUser ? (
        <AddUser
          onCancel={() => setShowAddUser(false)}
          onSave={handleAddUser}
        />
      ) : (
        <UserList
          users={users}
          onAddUser={() => setShowAddUser(true)}
        />
      )}
    </>
  );
}

export default App;