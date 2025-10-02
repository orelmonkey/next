import React, { Suspense } from 'react';
import Link from 'next/link';
import UsersTable from './UsersTable';

const UsersPage = async ({ searchParams }: PageProps<'/users'>) => {
  const { sortOrder } = await searchParams;

  return (
    <div>
      <h1>UsersPage</h1>
      <Link href={'/users/new'} className='btn'>
        New user
      </Link>
      <Suspense fallback={<p>Loading..</p>}>
        <UsersTable sortOrder={sortOrder as string} />
      </Suspense>
    </div>
  );
};

export default UsersPage;
