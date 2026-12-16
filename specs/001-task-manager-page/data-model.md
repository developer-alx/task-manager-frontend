# Data Model: Task Manager Page

## Entities

### PageConfig

Represents the entire owner page configuration.

- `profile: Profile`
- `links: LinkItem[]`
- `theme: Theme`
- `meta: Meta`

### Profile

Represents the owner profile information shown to visitors.

- `name: string`
- `handle: string`
- `bio: string`
- `avatarUrl?: string`

### LinkItem

Represents a single destination button in the visitor navigation list.

- `id: string`
- `title: string`
- `url: string`
- `icon: string` — maps to a `lucide-react` icon name
- `highlighted?: boolean`

### Theme

Represents the page theme values that the owner can customize.

- `primaryColor: string`
- `backgroundColor: string`
- `buttonColor: string`
- `buttonTextColor: string`
- `accentColor?: string`

### Meta

Represents page metadata for SEO and social sharing.

- `title: string`
- `description: string`
- `ogImage?: string`

## Validation Rules

- `profile.name`, `profile.handle`, and `profile.bio` MUST be non-empty strings.
- `links` MUST be an array; each item MUST have valid `id`, `title`, and `url`.
- `url` MUST be a valid absolute or relative link and MUST open in a new tab in the UI.
- `icon` MUST match a supported `lucide-react` icon name.
- Theme colors MUST be valid CSS color values.
- `meta.title` and `meta.description` MUST be present for SEO.

## Relationships

- A `PageConfig` owns one `Profile`, many `LinkItem` entries, one `Theme`, and one `Meta` block.
- `LinkItem` objects are rendered by `LinkList` and `LinkButton` components.
- `Theme` values are consumed by global CSS variables in `src/styles/globals.css`.

## Implementation Notes

- The page is static content-driven; no backend entity storage is required.
- The configuration contract is the central point of owner customization.
- Default values should be provided for any missing optional fields.
