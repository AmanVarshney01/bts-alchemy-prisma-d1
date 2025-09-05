import { env } from "cloudflare:workers";
import { PrismaD1 } from "@prisma/adapter-d1";
import "dotenv/config";
import path from "node:path";
import type { PrismaConfig } from "prisma";

export default {
	experimental: {
		adapter: true,
	},
	schema: path.join("prisma", "schema"),
	migrations: {
		path: path.join("prisma", "migrations"),
	},
} satisfies PrismaConfig;
