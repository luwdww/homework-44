import { useAppContext } from "../context/UseAppContext";

const UserList = () => {
  const { users, theme, toggleTheme } = useAppContext();

  return (
    <div className="user-list">
      <h3>User List</h3>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"} Theme
      </button>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

