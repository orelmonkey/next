import React from 'react';
import { sort } from 'fast-sort';
import Link from 'next/link';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  sortOrder: string;
}

const UsersTable = async ({ sortOrder }: Props) => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const users: User[] = await res.json();

  const sortedUsers = sort(users).asc(
    sortOrder === 'email' ? (u) => u.email : (u) => u.name
  );

  return (
    <table className='table table-bordered'>
      <thead>
        <tr>
          <th>
            <Link href='/users?sortOrder=name'>Name</Link>
          </th>
          <th>
            <Link href='/users?sortOrder=email'>Email</Link>
          </th>
        </tr>
      </thead>
      <tbody>
        {sortedUsers.map((usr) => (
          <tr key={usr.id}>
            <td>{usr.name}</td>
            <td>{usr.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UsersTable;
