import Link from 'next/link';
import { getServerSession } from 'next-auth';
import ProductCard from './components/ProductCard';
import { authOptions } from './api/auth/[...nextauth]/route';
import Image from 'next/image';

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <main className='relative h-screen'>
      <h1>Hello {session?.user?.name}</h1>
      <Link href='/users'>Users</Link>
      <ProductCard />
      <Image
        src='https://media.licdn.com/dms/image/v2/D4D12AQE6-AIm2o8Zfw/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1708753498052?e=1762387200&v=beta&t=xerRbZAmhIW5yGPJooZW6RXT8_rOg2JN0a2SMWfVfts'
        alt=''
        fill
        className='object-cover'
        quality={70}
        priority
      />
    </main>
  );
}
