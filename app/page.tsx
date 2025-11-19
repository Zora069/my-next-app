'use client'; // 需要在客户端运行 useEffect

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://wywcc81hl3.execute-api.ap-southeast-1.amazonaws.com/students") 
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Student List
          </h1>

          {loading && <p>Loading students...</p>}
          {error && <p>Error: {error}</p>}
          {!loading && !error && (
            <ul className="max-w-md text-lg text-zinc-600 dark:text-zinc-400">
              {students.map(student => (
                <li key={student.id}>
                  <strong>{student.name}</strong> — {student.email} — {student.course}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
