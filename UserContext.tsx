import { createContext, useState } from "react";
import type {ReactNode} from "react"
 type Address = {
  address1: string;
  address2: string;
};

 type User = {
  id: number;
  name: string;
  age: string;
  status: string;
  address: Address[];
};

type UserContextType = {
  users: User[];
  addUser: (user: User) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: number) => void;
};

export const UserContext = createContext<UserContextType | null>(null);

type Props = {
  children: ReactNode;
};

export const UserProvider = ({ children }: Props) => {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (user: User) => {
    setUsers([...users, user]);
  };

  const updateUser = (updatedUser: User) => {
    debugger
  setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
};

  const deleteUser = (id: number) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};