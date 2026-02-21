import {email, z} from 'zod';

export const usernameValidation=z.string()
                                 .min(2,"Username must be atleast 2 characters")
                                 .max(20,"Username must be atleast less than 20 characters")
                                 .regex(/^[A-Za-z\s]+$/,"Username should not contain special characters")


export const signUpSchema=z.object({
    name:usernameValidation,
    email:z.string().email({message:'Invalid email address'}),
    password:z.string().min(6,"Password must be atleast 6 characters")
})

export  const signInSchema=z.object({
    email:z.email("Invalid email address"),
    password:z.string().min(1,"Password is required")
})

export const transferSchema=z.object({
    email:z.string().email("Invalid email address"),
    amount:z.coerce.number().positive().multipleOf(0.01).max(3000),
    note:z.string().max(200).optional()
})