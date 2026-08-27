import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createProduct, updateProduct, deleteProduct, getProducts } from '@/app/actions/product'
import { prisma } from '@/lib/db'
import { auth } from '@/lib/auth'
import { Product } from '@prisma/client'

import { Session } from 'next-auth'

vi.mock('@/lib/db', async () => {
  const { mockPrisma } = await import('./mocks/db')
  return { prisma: mockPrisma }
})
vi.mock('@/lib/auth')
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}))

describe('Product Actions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(auth as unknown as () => Promise<Session | null>).mockResolvedValue({ 
      user: { id: 'admin-1', role: 'ADMIN', email: 'admin@test.com', name: 'Admin' },
      expires: '' 
    } as Session)
    vi.mocked(prisma.user.findUnique).mockResolvedValue({
      id: 'admin-1',
      name: 'Admin',
      email: 'admin@test.com',
    } as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)
  })

  it('should get all products', async () => {
    vi.mocked(prisma.product.findMany).mockResolvedValue([{ id: '1', name: 'Test Product' } as Product])
    
    const result = await getProducts({ pageIndex: 0, pageSize: 10 })
    expect(result.data).toHaveLength(1)
    expect(result.data[0].name).toBe('Test Product')
  })

  it('should create a product', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue(null)
    vi.mocked(prisma.product.create).mockResolvedValue({ id: '1' } as Product)
    
    const result = await createProduct({
      name: 'New Product',
      slug: 'new-product',
      description: 'Content',
      featured: true,
      published: true
    })
    
    expect(prisma.product.create).toHaveBeenCalled()
    expect(result.success).toBeDefined()
  })

  it('should update a product', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({ id: '1' } as Product)
    vi.mocked(prisma.product.update).mockResolvedValue({ id: '1' } as Product)
    
    const result = await updateProduct('1', {
      name: 'Updated Name',
      slug: 'updated-slug',
      description: 'Updated Content',
      featured: true,
      published: true
    })
    
    expect(prisma.product.update).toHaveBeenCalledWith({
      where: { id: '1' },
      data: expect.objectContaining({ name: 'Updated Name' })
    })
    expect(result.success).toBeDefined()
  })

  it('should delete a product', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({ id: '1', _count: { fishes: 0 } } as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)
    vi.mocked(prisma.product.delete).mockResolvedValue({ id: '1' } as Product)
    
    const result = await deleteProduct('1')
    
    expect(prisma.product.delete).toHaveBeenCalledWith({
      where: { id: '1' }
    })
    expect(result.success).toBeDefined()
  })

  it('should not delete a product if it has fishes', async () => {
    vi.mocked(prisma.product.findUnique).mockResolvedValue({ id: '1', _count: { fishes: 1 } } as any /* eslint-disable-line @typescript-eslint/no-explicit-any */)
    
    const result = await deleteProduct('1')
    
    expect(prisma.product.delete).not.toHaveBeenCalled()
    expect(result.error).toBe('Cannot delete product with associated fishes!')
  })
})
