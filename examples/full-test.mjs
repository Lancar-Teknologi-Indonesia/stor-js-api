#!/usr/bin/env node
/**
 * Stor Files REST API — Full Test Suite (Node.js)
 *
 * Tests all v1 API endpoints: user, plans, files, folders
 *
 * Usage:
 *   export STOR_API_KEY="sk_your-api-key"
 *   node examples/full-test.mjs
 */
import { api } from "./client.mjs";

let passed = 0;
let failed = 0;

function ok(name) {
  passed++;
  console.log(`  [PASS] ${name}`);
}
function fail(name, err) {
  failed++;
  console.log(`  [FAIL] ${name}: ${err}`);
}

// 1. User profile
console.log("\n1. User Profile");
try {
  const user = await api("/v1/user");
  if (user.data && user.data.email) {
    ok(`GET /v1/user (${user.data.email})`);
  } else {
    fail("GET /v1/user", "missing data");
  }
} catch (e) {
  fail("GET /v1/user", e.message);
}

// 2. Usage
console.log("\n2. Usage Stats");
try {
  const usage = await api("/v1/user/usage");
  if (typeof usage.storageUsed === "number") {
    ok(`GET /v1/user/usage (${(usage.storageUsed / 1024 / 1024).toFixed(1)}MB used)`);
  } else {
    fail("GET /v1/user/usage", "missing storageUsed");
  }
} catch (e) {
  fail("GET /v1/user/usage", e.message);
}

// 3. Plans
console.log("\n3. Plans");
try {
  const plans = await api("/v1/plans");
  if (plans.plans && plans.plans.length > 0) {
    ok(`GET /v1/plans (${plans.plans.length} plans)`);
  } else {
    fail("GET /v1/plans", "no plans");
  }
} catch (e) {
  fail("GET /v1/plans", e.message);
}

// 4. Files
console.log("\n4. Files");
try {
  const files = await api("/v1/files?limit=3");
  ok(`GET /v1/files (${files.total} total, page ${files.page}/${files.totalPages})`);

  if (files.files.length > 0) {
    const f = files.files[0];
    const detail = await api(`/v1/files/${f._id}`);
    ok(`GET /v1/files/${f._id} (${detail.file.originalName})`);

    const dl = await api(`/v1/files/${f._id}/download?expiresIn=1`);
    if (dl.url) {
      ok(`GET /v1/files/${f._id}/download`);
    } else {
      fail("Download URL", "missing url");
    }
  }
} catch (e) {
  fail("Files", e.message);
}

// 5. Search
console.log("\n5. Search");
try {
  const search = await api("/v1/files?q=test&limit=3");
  ok(`GET /v1/files?q=test (${search.total} results)`);
} catch (e) {
  fail("Search", e.message);
}

// 6. Folders CRUD
console.log("\n6. Folders");
let testFolderId = null;
try {
  const created = await api("/v1/folders", {
    method: "POST",
    body: JSON.stringify({ name: "api-test-folder" }),
  });
  testFolderId = created.folder._id;
  ok(`POST /v1/folders (${created.folder.name})`);
} catch (e) {
  fail("POST /v1/folders", e.message);
}

if (testFolderId) {
  try {
    const list = await api("/v1/folders");
    const found = list.folders.some((f) => f._id === testFolderId);
    if (found) ok("GET /v1/folders (found test folder)");
    else fail("GET /v1/folders", "test folder not found");
  } catch (e) {
    fail("GET /v1/folders", e.message);
  }

  try {
    const renamed = await api(`/v1/folders/${testFolderId}`, {
      method: "PATCH",
      body: JSON.stringify({ name: "api-test-renamed" }),
    });
    if (renamed.folder.name === "api-test-renamed") {
      ok(`PATCH /v1/folders/${testFolderId}`);
    } else {
      fail("PATCH folder", "name not updated");
    }
  } catch (e) {
    fail("PATCH folder", e.message);
  }

  try {
    const del = await api(`/v1/folders/${testFolderId}`, { method: "DELETE" });
    ok(`DELETE /v1/folders/${testFolderId}`);
  } catch (e) {
    fail("DELETE folder", e.message);
  }
}

// Summary
console.log(`\n${"=".repeat(40)}`);
console.log(`  PASSED: ${passed}`);
console.log(`  FAILED: ${failed}`);
console.log(`${"=".repeat(40)}`);
process.exit(failed > 0 ? 1 : 0);
