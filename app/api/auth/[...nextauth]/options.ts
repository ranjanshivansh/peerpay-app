import { db } from "@/db";
import { users } from "@/db/schema";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import {NextAuthOptions} from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { use } from "react";

export const authOptions:NextAuthOptions={
    providers:[
        CredentialsProvider({
            id: "credentials",
            name: "Credentials",
            credentials: {
                            email: { label: "Email", type: "text" },
                            password: { label: "Password", type: "password" }
                        },
            async authorize(credentials:any):Promise<any>{
                try{
                    const user=await db.query.users.findFirst({where: eq(users.email,credentials.email),});
                    if(!user){
                        throw new Error('No user found with this email')
                    }
                    const isPassWordCorrect=await bcrypt.compare(credentials.password,user.password);
                    if(!isPassWordCorrect){
                        throw new Error('Incorrect Password');
                    }
                    return {
                        id:user.id,
                        name:user.name,
                        email:user.email
                    };

                }catch(err:any){
                    throw new Error(err.message)
                }
            }
        })
    ],
    callbacks:{
         async session({ session, token }) {
            if(token){
                session.user.id=token.id;
                session.user.name=token.name;

            }
      return session
    },
    async jwt({ token, user}) {
        if(user){
            token.id=user.id.toString();
            token.name=user.name
        }
      return token
    }
},
    pages:{
        signIn:'/signin'
    },
    session:{
        strategy:"jwt"
    },
    secret:process.env.NEXTAUTH_SECRET
}