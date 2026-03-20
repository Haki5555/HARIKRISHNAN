import { useContext } from "react";
import { UserContext } from "./UserContext";
import { useNavigate } from "react-router-dom";

const ListPage = () => {
  const navigate = useNavigate();
  const context = useContext(UserContext);

  if (!context) return null;

  const { users, deleteUser } = context;

  return (
    <div>
      <h2>User List</h2>

      <table border={1}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Status</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.age}</td>
              <td>{user.status}</td>

              <td>
                {user.address.map((addr, index) => (
                  <div key={index}>
                    {addr.address1} - {addr.address2}
                  </div>
                ))}
              </td>

              <td>
  <button onClick={() => navigate("/", { state: user })}>
  Edit
</button>

  <button onClick={() => deleteUser(user.id)}>
    Delete
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListPage;