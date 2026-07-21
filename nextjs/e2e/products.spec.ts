import { test, expect } from '@playwright/test'

test.describe('Manajemen Produk E2E', () => {
  test('harus login admin, membuat produk baru, dan menghapusnya kembali untuk cleanup', async ({ page }) => {
    // 1. Kunjungi halaman login
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1000)

    // 2. Isi form login admin
    await page.getByLabel('Email').fill('admin@example.com')
    await page.getByLabel('Password').fill('password')
    await page.getByRole('button', { name: 'Sign In' }).click()

    // 3. Pastikan user berhasil dialihkan ke halaman dashboard
    await expect(page).toHaveURL('http://localhost:3000/dashboard')

    // 4. Buka halaman form pembuatan produk baru
    await page.goto('http://localhost:3000/dashboard/products/create')
    await page.waitForTimeout(1000)

    // Buat data unik menggunakan timestamp untuk mencegah error duplikasi slug di database
    const uniqueId = Date.now()
    const productTitle = `Produk E2E Baru ${uniqueId}`
    const productSlug = `produk-e2e-baru-${uniqueId}`

    // 5. Isi data produk baru
    await page.fill('input[name="name"]', productTitle)
    await page.fill('input[name="slug"]', productSlug)
    await page.fill('textarea[name="description"]', 'Deskripsi produk ini dibuat secara otomatis oleh skrip E2E Playwright.')
    await page.click('button[type="submit"]')

    // 6. Pastikan kembali ke daftar produk dan tulisan baru ada di layar
    await expect(page).toHaveURL('http://localhost:3000/dashboard/products')
    await expect(page.locator(`text=${productTitle}`)).toBeVisible()

    // --- Pembersihan Data (Cleanup) ---
    // 7. Cari baris produk yang baru dibuat dan buka menu dropdown aksinya
    const productRow = page.locator('tr').filter({ hasText: productTitle })
    await productRow.getByRole('button', { name: 'Open menu' }).click()

    // 8. Klik tombol Delete untuk menghapus produk dan mengamankan database dari polusi data
    await page.getByRole('menuitem', { name: 'Delete' }).click()

    // 9. Pastikan data produk tersebut sudah bersih dari daftar tabel
    await expect(page.locator(`text=${productTitle}`)).not.toBeVisible()
  })
})