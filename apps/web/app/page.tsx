"use client";
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

export default function Home() {
  const [message, setMessage] = useState('Connecting...');

  useEffect(() => {
    // This is just a test endpoint. Backend usually has a root GET.
    // If not, we can try calling /users or similar but that requires auth.
    // Let's assume the root / returns "Hello World!" (NestJS default)
    api.get('/')
      .then(res => setMessage(res.data))
      .catch(err => setMessage('Error connecting to backend: ' + err.message));
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-4">VFX Studio Internal Tool</h1>
      <p className="text-xl">Backend Status: <span className="font-mono bg-gray-200 px-2 py-1 rounded">{message}</span></p>

      <div className="mt-8 grid grid-cols-2 gap-4">
        <a href="/login" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">Login</a>
        <a href="/register" className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">Register</a>
      </div>
    </div>
  );
}
