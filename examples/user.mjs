#!/usr/bin/env node
/**
 * Stor Files REST API — User Profile & Usage (Node.js)
 *
 * Demonstrates: GET /v1/user, GET /v1/user/usage, GET /v1/plans
 *
 * Usage:
 *   export STOR_API_KEY="sk_your-api-key"
 *   node examples/user.mjs
 */
import { api } from "./client.mjs";

// 1. Get user profile
console.log("1. GET /v1/user");
const user = await api("/v1/user");
console.log(`   Name: ${user.data.name}`);
console.log(`   Email: ${user.data.email}`);
console.log(`   Plan: ${user.data.plan}`);
console.log(`   Storage: ${(user.data.storageUsed / 1024 / 1024).toFixed(1)}MB / ${(user.data.maxStorage / 1024 / 1024 / 1024).toFixed(1)}GB`);

// 2. Get usage stats
console.log("\n2. GET /v1/user/usage");
const usage = await api("/v1/user/usage");
console.log(`   Storage used: ${(usage.storageUsed / 1024 / 1024).toFixed(1)}MB`);
console.log(`   Max storage: ${(usage.maxStorage / 1024 / 1024 / 1024).toFixed(1)}GB`);
console.log(`   Bandwidth used: ${(usage.bandwidthUsed / 1024 / 1024).toFixed(1)}MB`);
console.log(`   Plan: ${usage.plan}`);

// 3. List available plans (no auth required)
console.log("\n3. GET /v1/plans");
const plans = await api("/v1/plans");
for (const plan of plans.plans) {
  console.log(`   ${plan.name} — ${plan.slug}`);
}

console.log("\nDone!");
