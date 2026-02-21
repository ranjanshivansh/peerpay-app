import { relations } from "drizzle-orm";
import { boolean, numeric, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";


export  const users=pgTable("users",{
    id:uuid("id").defaultRandom().primaryKey(),
    name:text("name").notNull(),
    email:text("email").notNull().unique(),
    password:text("password").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt:timestamp("updated_at",{ withTimezone: true }).defaultNow()
})

export const accounts = pgTable(
  "accounts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull().default("credentials"),
    provider: text("provider").notNull().default("credentials"),
    providerAccountId: text("provider_account_id").notNull(), // usually email
  },
  (table) => ({
   providerAccountUnique: uniqueIndex("provider_account_unique").on(
      table.provider,
      table.providerAccountId
    ),
  })
);

export const sessions=pgTable("sessions",{
    id:uuid("id").defaultRandom().primaryKey(),
    sessionToken:text("sessionToken").notNull().unique(),
    userId:uuid("userId").notNull().references(()=>users.id,{onDelete:"cascade"}),
    expires:timestamp("expires").notNull()
})

export const verificationTokens = pgTable("verification_tokens",{
    id:text("id").notNull().primaryKey(),
    token:text("token").notNull().unique(),
    expires:timestamp("expires").notNull(),
});

export const wallets = pgTable("wallets", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  balance: numeric("balance", { precision: 12, scale: 2 }).notNull().default("2000.00"),
  currency: text("currency").notNull().default("INR"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const transactions = pgTable("transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  senderId: uuid("sender_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  receiverId: uuid("receiver_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  amount: numeric("amount", { precision: 12, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // pending | completed | failed
  note: text("note"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const transactionOtps = pgTable("transaction_otps", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  transactionId: uuid("transaction_id").notNull().references(() => transactions.id, { onDelete: "cascade" }),
  otp: text("otp").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userRelations=relations(users,({one,many})=>({
    wallets:one(wallets),
    accounts:many(accounts),
    sessions:many(sessions),
    transactionOtps:many(transactionOtps),
    sentTransactions:many(transactions,{
        relationName:"sender"
    }),
    receivedTransactions:many(transactions,{
        relationName:"receiver"
    })
}))

export const walletRelations=relations(wallets,({one})=>({
    user:one(users,{
        fields:[wallets.userId],
        references:[users.id]
    })
}))

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.userId],
    references: [users.id],
  }),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.userId],
    references: [users.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one, many }) => ({
  sender: one(users, {
    fields: [transactions.senderId],
    references: [users.id],
    relationName: "sender",
  }),
  receiver: one(users, {
    fields: [transactions.receiverId],
    references: [users.id],
    relationName: "receiver",
  }),
    otp: many(transactionOtps),
}));

export const transactionOtpsRelations = relations(transactionOtps, ({ one }) => ({
  user: one(users, {
    fields: [transactionOtps.userId],
    references: [users.id],
  }),
 transaction: one(transactions, {
    fields: [transactionOtps.transactionId],
    references: [transactions.id],
  }),
}));
