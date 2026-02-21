'use client';
import React from 'react'
import { Button } from '../ui/button'
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LogOutButton() {
    const router=useRouter();
    const handleLogOut=async()=>{
    await signOut({redirect:false});
    router.push("/");
  }
  return (
    <div>
      <Button onClick={handleLogOut} variant="outline" size="sm">
                Logout
     </Button>
    </div>
  )
}
