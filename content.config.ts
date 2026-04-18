import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    books: defineCollection({
      type: 'page',
      source: 'books/*.md',
      schema: z.object({
        title: z.string(),
        subtitle: z.string(),
        price: z.string(),
        cover_image: z.string(),
        category: z.string(),
        featured: z.boolean().default(false),
        amazon_link: z.string(),
        benefits: z.array(z.string()).default([]),
        reviews: z.object({
          rating: z.number(),
          quote: z.string()
        }).optional()
      })
    })
  }
})
