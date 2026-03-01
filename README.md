# stor-js-api

Node.js examples for the [Stor Files](https://stor.co.id) REST API using native `fetch`.

No dependencies required — uses built-in Node.js `fetch` (Node 18+).

## Setup

Set your API key as an environment variable:

```bash
export STOR_API_KEY="sk_your-api-key"
```

You can generate API keys from your [Stor Files dashboard](https://stor.co.id/api-keys).

## Examples

| File | Description |
|------|-------------|
| `examples/user.mjs` | Get user profile and usage stats |
| `examples/files.mjs` | List, download, rename, copy, delete files |
| `examples/folders.mjs` | Create, list, rename, delete folders |
| `examples/full-test.mjs` | Full test suite — all API endpoints |

## Run

```bash
# User profile & usage
node examples/user.mjs

# File operations
node examples/files.mjs

# Folder operations
node examples/folders.mjs

# Full test suite
node examples/full-test.mjs
```

## API Endpoints

### Authentication

All requests require an API key in the `Authorization` header:

```
Authorization: Bearer sk_your-api-key
```

### Available Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/v1/user` | Get user profile |
| GET | `/v1/user/usage` | Get storage/bandwidth usage |
| GET | `/v1/plans` | List available plans (no auth) |
| GET | `/v1/files` | List files (paginated) |
| GET | `/v1/files/:id` | Get file details |
| GET | `/v1/files/:id/download` | Generate download URL |
| POST | `/v1/files/:id/copy` | Copy a file |
| POST | `/v1/files/:id/move` | Move file to folder |
| PATCH | `/v1/files/:id` | Rename or update file |
| DELETE | `/v1/files/:id` | Delete a file |
| GET | `/v1/folders` | List folders |
| POST | `/v1/folders` | Create a folder |
| PATCH | `/v1/folders/:id` | Rename a folder |
| DELETE | `/v1/folders/:id` | Delete folder + contents |
| GET | `/v1/analytics/overview` | Analytics overview (advanced+) |
| GET | `/v1/analytics/top-files` | Top downloaded files (advanced+) |

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `STOR_API_KEY` | — | Your API key (starts with `sk_`) |
| `STOR_API_URL` | `https://api.stor.co.id` | API base URL |

## Documentation

Full API documentation: [stor.co.id/docs/api](https://stor.co.id/docs/api)

## License

MIT
