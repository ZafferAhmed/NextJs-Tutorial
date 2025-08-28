/**@type {import ("drizzle-kit").Config} */
export default {
  schema: "./app/configs/schema.js",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://neondb_owner:npg_L8UjmaPklG5q@ep-raspy-sun-a8hasrhk-pooler.eastus2.azure.neon.tech/ai-short-video-generator?sslmode=require&channel_binding=require",
  },
};
