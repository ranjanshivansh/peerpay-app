import { db } from "@/db";
import { transactions, users, wallets } from "@/db/schema";
import { transferSchema } from "@/lib/validations/auth";
import { eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { success } from "zod";
import { authOptions } from "../auth/[...nextauth]/options";
import { error } from "console";


export async function POST(request:Request){
    try{

        //Authenticate

        const session=await getServerSession(authOptions);
        if(!session?.user?.id){
            return NextResponse.json({
                success:false,
                errors:"Unauthorized user"
            },{
                status:401
            })
        }
        const senderId=session.user.id;

        //Validate Receiver
        const body= await request.json(); 
        const parsed=transferSchema.safeParse(body);
        if(!parsed.success){
            return NextResponse.json({
                success:false,
                error:"Invalid Input"
            },
            {status:400}
            )
        }
        const {email,amount,note}=parsed.data;
        const receiver=await db.query.users.findFirst({where: eq(users.email,email),});
        if(!receiver){
            return NextResponse.json({
            success:false,    
            error: "Receiver not found"
            },{
                status:400
            })
        }

        //transaction

        if(receiver.id===senderId){
            return NextResponse.json({
                success:false,
                error:"Cannot send to yourself"
            },{
                status:400
            })
        }
         
        // Finds Sender Wallet
        await db.transaction(async (tx)=>{
            const senderWallet= await tx.select().from(wallets).where(eq(wallets.userId,senderId))
            if(!senderWallet.length){
                throw new Error("Sender wallet not found");
            }

            const senderBalance=Number(senderWallet[0].balance);
            if(senderBalance<amount){
                throw new Error("Insufficient Ballance");
            }

            const receiverWallet=await tx.select().from(wallets).where(eq(wallets.userId,receiver.id)).for("update");
            if(!receiverWallet.length){
                throw new Error("No such receiver found");
            }

            const receiverBalance=Number(receiverWallet[0].balance);

            //Sender ka balance cut

            await tx.update(wallets).set({balance:(senderBalance-amount).toFixed(2)}).where(eq(senderId,wallets.userId));
        

            //Receiver

            await tx.update(wallets).set({balance:(receiverBalance+amount).toFixed(2)}).where(eq(wallets.userId,receiver.id));

            await tx.insert(transactions).values({
                senderId: senderId,
                receiverId: receiver.id,
                amount: amount.toFixed(2),
                note,
                status: "completed",
                });
                
        })
        return NextResponse.json({
                    success:true,
                    message:"Transfer Succesful",
                });

    }catch(err:any){
        return NextResponse.json({
            success:false,
            error:err.message
        },{
            status:400
        })
    }
}