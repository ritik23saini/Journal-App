import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { NextResponse } from 'next/server';

const getJwtSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set');
  }
  return new TextEncoder().encode(secret);
};

export async function signToken(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h')
    .sign(getJwtSecretKey());
}

export async function verifyToken() {
    try {
        const cookieStore = await cookies(); 
        const token = cookieStore.get('token')?.value; 

        if (!token) {
            return null; 
        }

        const { payload } = await jwtVerify(token, getJwtSecretKey());
        
        return payload; 

    } catch (error) {
        console.error('Token verification failed:', error);
        return null;
    }
}