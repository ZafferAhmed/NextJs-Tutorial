import { boolean, pgTable, serial, varchar } from "drizzle-orm/pg-core";

export const Users = pgTable("users",{
    id:serial("id").primaryKey(),
    name:varchar("name").notNull(),
    email:varchar("email").notNull(),
    password:varchar("password").notNull(),
    imageUrl:varchar("imageUrl"),
    subscription:boolean("subscription").default(false)
})