import { db } from "@/db";
import { accounts, users, wallets } from "@/db/schema";
import { signUpSchema } from "@/lib/validations/auth";
import bcrypt from "bcryptjs"
import { error } from "console";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function POST(request:Request){
    try{
        const body=await request.json();
        const parsed=signUpSchema.safeParse(body);
        if(!parsed.success){
            return  NextResponse.json(
                {
                    success:false,
                    errors:parsed.error.flatten(),
                },
                {status:400}
            )
        }
         const {name,email,password}=parsed.data;
         const existingUser=await db.query.users.findFirst({where: eq(users.email,email),});

        if(existingUser){
            return NextResponse.json(
                {error:"User already exists"},
                {status:400}
            )
        }

        //Hash Password
        const hashedPassword=await bcrypt.hash(password,10);

        //Insert User into db

        const newUser=await db.transaction(async (tx)=>{
            const [createdUser]=await tx.insert(users).values({name,email,password:hashedPassword}).returning();
            //Insert into Accounts uske baad ,wallets
            await tx.insert(accounts).values({userId:createdUser.id,providerAccountId:email});
            await tx.insert(wallets).values({userId:createdUser.id})
            
            return createdUser;
        })

        return NextResponse.json(
      { message: "User created successfully", userId: newUser.id },
      { status: 201 }
    );
    }catch(error){
        console.error("Error registering user",error)
        return Response.json(
            {
                success:false,
                message:"Error registering user"
            },{
                status:500
            }
        )
    }

}