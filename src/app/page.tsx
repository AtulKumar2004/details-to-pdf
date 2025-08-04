"use client";
import dynamic from 'next/dynamic';

const UserForm = dynamic(() => import('@components/UserForm'), { ssr: false });

export default function Home() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-screen w-screen flex-col items-center pt-10">
      <UserForm />
    </form>
  )
}