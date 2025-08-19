import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-webpack5';
import { DataTable, Column } from '../components/DataTable';


// -------- Sample User Data --------
interface User {
  id: number;
  name: string;
  email: string;
  age: number;
}

const sampleUsers: User[] = [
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

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
};
export default meta;
type Story = StoryObj<typeof DataTable>;

// -------- Default DataTable Story --------
export const Default: Story = {
  render: () => {
    const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    return (
      <div className="p-8">
        <h2 className="text-xl font-bold mb-4 text-center">User Table</h2>
        
        <div className="text-center mb-4">
          <button
            onClick={() => setLoading(!loading)}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-all"
          >
            {loading ? 'Stop Loading' : 'Start Loading'}
          </button>
        </div>

        <DataTable
          data={sampleUsers}
          columns={columns}
          loading={loading}
          selectable
          onRowSelect={setSelectedUsers}
        />

        <div className="mt-4 text-center">
          <h3 className="font-semibold">Selected Users:</h3>
          {selectedUsers.length > 0 ? (
            <ul className="list-disc pl-5 inline-block text-left">
              {selectedUsers.map(u => (
                <li key={u.id}>
                  {u.name} - {u.email} - {u.age} years
                </li>
              ))}
            </ul>
          ) : (
            <p>No users selected.</p>
          )}
        </div>
      </div>
    );
  },
};
