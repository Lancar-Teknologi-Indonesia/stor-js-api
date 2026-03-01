#!/usr/bin/env node
/**
 * Stor Files REST API — File Operations (Node.js)
 *
 * Demonstrates: List, Get, Download URL, Copy, Rename, Delete files
 *
 * Usage:
 *   export STOR_API_KEY="sk_your-api-key"
 *   node examples/files.mjs
 */
import { api } from "./client.mjs";

// 1. List files (first page, 5 per page)
console.log("1. GET /v1/files?limit=5");
const list = await api("/v1/files?limit=5");
console.log(`   Total files: ${list.total}`);
console.log(`   Page ${list.page}/${list.totalPages}`);
for (const f of list.files) {
  console.log(`   - ${f.originalName} (${f.size} bytes, ${f.downloads} downloads)`);
}

if (list.files.length === 0) {
  console.log("\n   No files found. Upload some files first!");
  process.exit(0);
}

const fileId = list.files[0]._id;
const fileName = list.files[0].originalName;

// 2. Get file details
console.log(`\n2. GET /v1/files/${fileId}`);
const detail = await api(`/v1/files/${fileId}`);
console.log(`   Name: ${detail.file.originalName}`);
console.log(`   Size: ${detail.file.size} bytes`);
console.log(`   Type: ${detail.file.mimeType}`);
console.log(`   Downloads: ${detail.file.downloads}`);
console.log(`   Created: ${detail.file.createdAt}`);

// 3. Generate download URL
console.log(`\n3. GET /v1/files/${fileId}/download`);
const dl = await api(`/v1/files/${fileId}/download?expiresIn=1`);
console.log(`   URL: ${dl.url}`);
console.log(`   Expires: ${dl.expiresAt}`);

// 4. Search files
console.log("\n4. GET /v1/files?q=test");
const search = await api("/v1/files?q=test&limit=3");
console.log(`   Found ${search.total} files matching 'test'`);
for (const f of search.files) {
  console.log(`   - ${f.originalName}`);
}

console.log("\nDone!");
