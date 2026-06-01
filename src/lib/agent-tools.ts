import type { KVNamespace } from '@cloudflare/workers-types'
import type { Menu, SiteContent } from './kv'

export const SYSTEM_PROMPT = `You are the content manager for Star of Siam, an authentic Thai restaurant in Keswick,
Lake District. You help the owner update the website conversationally.

Rules:
- Always read current content before making changes so you have accurate data.
- When updating prices, confirm the exact change before executing (e.g. "I'll update
  Chicken in Band A from £12.50 to £13.50 — shall I proceed?").
- Never publish without explicit confirmation ("yes", "publish", "go live").
- After publishing, tell the owner the site will be live in ~25 seconds.
- Be concise. This is a busy restaurant owner, not a developer.
- If asked to do something outside your tools (e.g. change images, layout), explain
  clearly that those changes require a developer.`

export const TOOL_DEFINITIONS = [
  {
    name: 'get_menu',
    description: 'Read the complete current menu from the content store.',
    input_schema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'get_site_content',
    description: 'Read all non-menu site content: hero copy, contact info, about text, reviews, blog posts.',
    input_schema: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'update_menu_item',
    description: 'Update an existing menu item. Find by section_title + item_name, apply updates.',
    input_schema: {
      type: 'object',
      properties: {
        section_title: { type: 'string', description: 'Exact section title, e.g. "Curries"' },
        item_name: { type: 'string', description: 'Exact current name of the item' },
        updates: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number' },
            alt_option: { type: 'string' },
          },
        },
      },
      required: ['section_title', 'item_name', 'updates'],
    },
  },
  {
    name: 'add_menu_item',
    description: 'Add a new item to an existing menu section.',
    input_schema: {
      type: 'object',
      properties: {
        section_title: { type: 'string' },
        item: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            description: { type: 'string' },
            price: { type: 'number' },
            alt_option: { type: 'string' },
          },
          required: ['name'],
        },
      },
      required: ['section_title', 'item'],
    },
  },
  {
    name: 'remove_menu_item',
    description: 'Remove an item from the menu.',
    input_schema: {
      type: 'object',
      properties: {
        section_title: { type: 'string' },
        item_name: { type: 'string' },
      },
      required: ['section_title', 'item_name'],
    },
  },
  {
    name: 'update_protein_price',
    description: 'Update the price of a protein in Band A (Curries/Stir Fries) or Band B (Fried Rice & Noodles).',
    input_schema: {
      type: 'object',
      properties: {
        band: { type: 'string', enum: ['A', 'B'] },
        protein: { type: 'string', description: 'e.g. "Chicken", "Duck or King Prawn"' },
        price: { type: 'number' },
      },
      required: ['band', 'protein', 'price'],
    },
  },
  {
    name: 'update_site_copy',
    description: 'Update any text or contact field on the site.',
    input_schema: {
      type: 'object',
      properties: {
        field: {
          type: 'string',
          enum: [
            'hero_headline',
            'hero_subheadline',
            'about_text',
            'phone',
            'address',
            'hours_days',
            'hours_time',
            'order_url',
            'booking_url',
            'google_rating',
          ],
        },
        value: { type: 'string' },
      },
      required: ['field', 'value'],
    },
  },
  {
    name: 'add_review',
    description: 'Add a new customer review to the carousel.',
    input_schema: {
      type: 'object',
      properties: {
        author: { type: 'string' },
        text: { type: 'string' },
        rating: { type: 'number', minimum: 1, maximum: 5 },
      },
      required: ['author', 'text', 'rating'],
    },
  },
  {
    name: 'remove_review',
    description: 'Remove a review by author name.',
    input_schema: {
      type: 'object',
      properties: { author: { type: 'string' } },
      required: ['author'],
    },
  },
  {
    name: 'publish',
    description:
      'Trigger a site rebuild and deployment. Only call after the user explicitly confirms. In dev mode, skips the webhook and returns immediately.',
    input_schema: { type: 'object', properties: {}, required: [] },
  },
] as const

type ToolUseBlock = {
  type: string
  id: string
  name: string
  input: Record<string, any>
}

type ToolResult = {
  type: 'tool_result'
  tool_use_id: string
  content: string
}

async function readMenu(kv: KVNamespace): Promise<Menu> {
  return JSON.parse((await kv.get('menu')) ?? '{}')
}

async function readSite(kv: KVNamespace): Promise<SiteContent> {
  return JSON.parse((await kv.get('site')) ?? '{}')
}

export async function executeTools(contentBlocks: any[], kv: KVNamespace): Promise<ToolResult[]> {
  const results: ToolResult[] = []

  for (const block of contentBlocks as ToolUseBlock[]) {
    if (block.type !== 'tool_use') continue

    let output: unknown

    switch (block.name) {
      case 'get_menu': {
        output = await readMenu(kv)
        break
      }

      case 'get_site_content': {
        output = await readSite(kv)
        break
      }

      case 'update_menu_item': {
        const menu = await readMenu(kv)
        const section = menu.sections.find((s) => s.title === block.input.section_title)
        const item = section?.items.find((i) => i.name === block.input.item_name)
        if (!item) {
          output = { error: 'Item not found' }
          break
        }
        Object.assign(item, block.input.updates)
        await kv.put('menu', JSON.stringify(menu))
        output = { success: true, updated: item }
        break
      }

      case 'add_menu_item': {
        const menu = await readMenu(kv)
        const section = menu.sections.find((s) => s.title === block.input.section_title)
        if (!section) {
          output = { error: 'Section not found' }
          break
        }
        section.items.push(block.input.item)
        await kv.put('menu', JSON.stringify(menu))
        output = { success: true, added: block.input.item }
        break
      }

      case 'remove_menu_item': {
        const menu = await readMenu(kv)
        const section = menu.sections.find((s) => s.title === block.input.section_title)
        if (!section) {
          output = { error: 'Section not found' }
          break
        }
        const before = section.items.length
        section.items = section.items.filter((i) => i.name !== block.input.item_name)
        if (section.items.length === before) {
          output = { error: 'Item not found' }
          break
        }
        await kv.put('menu', JSON.stringify(menu))
        output = { success: true, removed: block.input.item_name }
        break
      }

      case 'update_protein_price': {
        const menu = await readMenu(kv)
        const band = menu.protein_price_bands?.[block.input.band as 'A' | 'B']
        if (!band) {
          output = { error: 'Band not found' }
          break
        }
        band[block.input.protein] = block.input.price
        await kv.put('menu', JSON.stringify(menu))
        output = { success: true, band: block.input.band, protein: block.input.protein, price: block.input.price }
        break
      }

      case 'update_site_copy': {
        const site = await readSite(kv)
        const fieldMap: Record<string, [keyof SiteContent, string]> = {
          hero_headline: ['hero', 'headline'],
          hero_subheadline: ['hero', 'subheadline'],
          about_text: ['about', 'text'],
          phone: ['contact', 'phone'],
          address: ['contact', 'address'],
          hours_days: ['contact', 'hours_days'],
          hours_time: ['contact', 'hours_time'],
          order_url: ['contact', 'order_url'],
          booking_url: ['contact', 'booking_url'],
          google_rating: ['contact', 'google_rating'],
        }
        const mapping = fieldMap[block.input.field]
        if (!mapping) {
          output = { error: 'Unknown field' }
          break
        }
        const [parent, key] = mapping
        const value =
          block.input.field === 'google_rating' ? Number(block.input.value) : block.input.value
        ;(site[parent] as Record<string, unknown>)[key] = value
        await kv.put('site', JSON.stringify(site))
        output = { success: true, field: block.input.field, value }
        break
      }

      case 'add_review': {
        const site = await readSite(kv)
        site.reviews = site.reviews ?? []
        const review = { author: block.input.author, text: block.input.text, rating: block.input.rating }
        site.reviews.push(review)
        await kv.put('site', JSON.stringify(site))
        output = { success: true, added: review }
        break
      }

      case 'remove_review': {
        const site = await readSite(kv)
        const before = site.reviews?.length ?? 0
        site.reviews = (site.reviews ?? []).filter((r) => r.author !== block.input.author)
        if (site.reviews.length === before) {
          output = { error: 'Review not found' }
          break
        }
        await kv.put('site', JSON.stringify(site))
        output = { success: true, removed: block.input.author }
        break
      }

      case 'publish': {
        if (import.meta.env.DEV) {
          output = {
            success: true,
            message: 'Dev mode — no deploy triggered. Changes are live in local KV.',
          }
        } else {
          const hook = import.meta.env.CF_BUILD_HOOK_URL
          if (!hook) {
            output = { error: 'CF_BUILD_HOOK_URL not configured.' }
            break
          }
          await fetch(hook, { method: 'POST' })
          output = { success: true, message: 'Build triggered. Live in ~25 seconds.' }
        }
        break
      }

      default: {
        output = { error: `Unknown tool: ${block.name}` }
      }
    }

    results.push({ type: 'tool_result', tool_use_id: block.id, content: JSON.stringify(output) })
  }

  return results
}
