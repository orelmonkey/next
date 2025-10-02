import { notFound } from 'next/navigation';
import React from 'react';

const UserDetailsPage = async ({ params }: PageProps<'/users/[id]'>) => {
  const { id } = await params;

  if (+id > 10) {
    notFound();
  }

  return <div>UserDetails Page {id}</div>;
};

export default UserDetailsPage;
