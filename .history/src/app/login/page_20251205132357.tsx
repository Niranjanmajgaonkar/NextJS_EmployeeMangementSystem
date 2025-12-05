'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const message = searchParams.get('message');
    if (message) {
      toast.error(message);
    }
  }, [searchParams]);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      router.push('/');
    } else {
      toast.error((await res.json()).error || 'An unexpected error occurred.');
    }
  };

  return (
    <form onSubmit={handle} className="max-w-sm mx-auto mt-20 space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <input
        className="w-full border p-2"
        placeholder="username"
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        className="w-full border p-2"
        placeholder="password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button className="w-full bg-blue-600 text-white p-2">Sign in</button>
      <p className="text-center">
        <a href="/register" className="text-blue-600">
          Register
        </a>
      </p>
    </form>
  );
}