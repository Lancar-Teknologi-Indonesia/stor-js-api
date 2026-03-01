#!/usr/bin/env node
/**
 * Stor Files REST API — Folder Operations (Node.js)
 *
 * Demonstrates: Create, List, Rename, Delete folders
 *
 * Usage:
 *   export STOR_API_KEY="sk_your-api-key"
 *   node examples/folders.mjs
 */
import { api } from "./client.mjs";

// 1. List root folders
console.log("1. GET /v1/folders");
const root = await api("/v1/folders");
console.log(`   Root folders: ${root.folders.length}`);
for (const f of root.folders) {
  console.log(`   - ${f.name} (id: ${f._id})`);
}

// 2. Create a test folder
console.log("\n2. POST /v1/folders");
const created = await api("/v1/folders", {
  method: "POST",
  body: JSON.stringify({ name: "api-test-folder" }),
});
const folderId = created.folder._id;
console.log(`   Created: ${created.folder.name} (id: ${folderId})`);

// 3. Create a subfolder
console.log("\n3. POST /v1/folders (subfolder)");
const sub = await api("/v1/folders", {
  method: "POST",
  body: JSON.stringify({ name: "sub-folder", parentId: folderId }),
});
console.log(`   Created: ${sub.folder.name} inside ${created.folder.name}`);

// 4. Rename folder
console.log(`\n4. PATCH /v1/folders/${folderId}`);
const renamed = await api(`/v1/folders/${folderId}`, {
  method: "PATCH",
  body: JSON.stringify({ name: "api-test-renamed" }),
});
console.log(`   Renamed to: ${renamed.folder.name}`);

// 5. List updated folders
console.log("\n5. GET /v1/folders");
const updated = await api("/v1/folders");
for (const f of updated.folders) {
  console.log(`   - ${f.name}`);
}

// 6. Delete folder (cascading — deletes subfolder too)
console.log(`\n6. DELETE /v1/folders/${folderId}`);
const del = await api(`/v1/folders/${folderId}`, { method: "DELETE" });
console.log(`   Deleted ${del.deleted.folders} folders, ${del.deleted.files} files`);

console.log("\nDone!");
