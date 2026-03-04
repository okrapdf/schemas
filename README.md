# @okrapdf/schemas

Shared [Zod](https://zod.dev) schemas and TypeScript types for [OkraPDF](https://okrapdf.com).

```
npm install @okrapdf/schemas
```

## Usage

```ts
import { DocumentStatusSchema, EntitySchema } from '@okrapdf/schemas';

// Validate API responses
const status = DocumentStatusSchema.parse(apiResponse);

// Import specific domain schemas
import { CollectionQueryEventSchema } from '@okrapdf/schemas/collection-query';
import { PageResourceSchema } from '@okrapdf/schemas/page-resource';
import { VendorPluginSpecSchema } from '@okrapdf/schemas/vendor-plugin';
```

## Exports

| Path | Contents |
|------|----------|
| `@okrapdf/schemas` | All schemas re-exported |
| `@okrapdf/schemas/document` | Document metadata |
| `@okrapdf/schemas/entity` | Extracted entities/nodes |
| `@okrapdf/schemas/vendor` | Vendor pipeline types |
| `@okrapdf/schemas/vendor-plugin` | Plugin spec/config |
| `@okrapdf/schemas/collection` | Collection CRUD |
| `@okrapdf/schemas/collection-query` | Fan-out query events |
| `@okrapdf/schemas/page-resource` | Page image URLs |
| `@okrapdf/schemas/document-ref` | Document references |
| `@okrapdf/schemas/document-url` | URL builder schemas |
| `@okrapdf/schemas/export` | Export format types |
| `@okrapdf/schemas/lineage` | Cryptographic lineage |

## License

MIT
