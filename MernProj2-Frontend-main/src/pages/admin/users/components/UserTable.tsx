import { Delete, Edit } from "lucide-react";
import { deleteUser, IUser } from "../../../../store/adminUserSlice";
import { useAppDispatch } from "../../../../store/hooks";
import { useState, useMemo } from "react";

const UserTable = ({ users }: { users: IUser[] }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useAppDispatch();

  const handleDelete = (id: string) => {
    if (id) dispatch(deleteUser(id));
  };

  const filteredUsers = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();
    return users.filter((user) =>
      [user?.email, user?.id, user?.username].some((field) =>
        field?.toLowerCase().includes(lowerSearch)
      )
    );
  }, [searchTerm, users]);
  

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Search for users"
        className="w-80 h-11 pl-12 pr-5 py-2.5 text-base text-gray-900 bg-transparent border border-gray-300 rounded-full placeholder-gray-400 focus:outline-none"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredUsers.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <table className="min-w-full rounded-xl">
          <thead>
            <tr className="bg-gray-50">
              {["User Id", "Username", "Email", "Actions"].map(
                (header, index) => (
                  <th
                    key={index}
                    scope="col"
                    className={`p-5 text-left text-sm font-semibold text-gray-900 capitalize ${
                      index === 0
                        ? "rounded-tl-xl"
                        : index === 3
                        ? "rounded-tr-xl"
                        : ""
                    }`}
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-300">
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="bg-white hover:bg-gray-50 transition-all duration-300"
              >
                <td className="p-5 text-sm text-gray-900">{user?.id}</td>
                <td className="p-5 text-sm text-gray-900">{user?.username}</td>
                <td className="p-5 text-sm text-gray-900">{user?.email}</td>
                <td className="p-5">
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-full hover:bg-blue-100">
                      <Edit className="text-blue-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="p-2 rounded-full hover:bg-red-100"
                    >
                      <Delete className="text-red-500" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default UserTable;
