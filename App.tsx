import React, { useState } from 'react';
import { DataTable, Column } from './components/DataTable';
import { Layout } from './components/Layout';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com', age: 25 },
  { id: 2, name: 'Bob', email: 'bob@example.com', age: 30 },
  { id: 3, name: 'Charlie', email: 'charlie@example.com', age: 22 },
  { id: 4, name: 'David', email: 'david@example.com', age: 28 },
];

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];

function App() {
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-6 text-gray-900 animate-pulse text-center">
        User Table
      </h1>
      


      <div className="mb-6 text-center">
        <button
          onClick={() => setLoading(!loading)}
          className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg hover:scale-105 transform transition duration-300"
        >
          {loading ? 'Stop Loading' : 'Start Loading'}
        </button>
      </div>

      <DataTable
        data={users}
        columns={columns}
        loading={loading}
        selectable
        onRowSelect={setSelectedUsers}
      />

      <div className="mt-6 text-gray-900 text-center w-full">
        <h2 className="text-2xl font-semibold mb-3">Selected Users:</h2>
        {selectedUsers.length > 0 ? (
          <ul className="list-disc pl-5 inline-block text-left max-w-full break-words space-y-1">
            {selectedUsers.map((user) => (
              <li
                key={user.id}
                className="p-2 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-colors duration-300"
              >
                {user.name} - {user.email} - {user.age} years
              </li>
            ))}
          </ul>
        ) : (
          <p>No users selected.</p>
        )}
      </div>
    </Layout>
  );
}

export default App;
