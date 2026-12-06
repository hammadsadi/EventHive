import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});
const config = {
  port: process.env.PORT || 5050,
  connection_string: process.env.DATABASE_URL,
};
export default config;
