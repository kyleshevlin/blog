import type React from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Todo = any

export type WithChildren = { children: React.ReactNode }

// An image imported from a relative path (e.g. `./images/foo.jpg`) resolves to
// `ImageMetadata`, while images in `public` are referenced by string URL.
export type ImageSource = ImageMetadata | string
