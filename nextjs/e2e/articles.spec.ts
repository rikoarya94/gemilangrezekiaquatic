import { test, expect } from '@playwright/test'

test.describe('Manajemen Artikel E2E', () => {
  test('harus login admin, membuat artikel baru, dan menghapusnya kembali untuk cleanup', async ({ page }) => {
    // 1. Kunjungi halaman login (gunakan URL absolut karena baseURL default di-comment)
    await page.goto('http://localhost:3000/login', { waitUntil: 'networkidle' })
    await page.waitForTimeout(1000) // Jeda agar hidrasi React selesai sempurna

    // 2. Isi form login admin menggunakan locator yang direkomendasikan Playwright
    await page.getByLabel('Email').fill('admin@example.com')
    await page.getByLabel('Password').fill('password')
    await page.getByRole('button', { name: 'Sign In' }).click()

    // 3. Pastikan user berhasil dialihkan ke halaman dashboard
    await expect(page).toHaveURL('http://localhost:3000/dashboard')

    // 4. Buka halaman form pembuatan artikel baru
    await page.goto('http://localhost:3000/dashboard/articles/create')
    await page.waitForTimeout(1000) // Tunggu Fast Refresh / HMR selesai re-render

    // Buat data unik menggunakan timestamp untuk mencegah error duplikasi slug di database
    const uniqueId = Date.now()
    const articleTitle = `Artikel E2E Baru ${uniqueId}`
    const articleSlug = `artikel-e2e-baru-${uniqueId}`

    // 5. Isi data artikel baru
    await page.fill('input[name="title"]', articleTitle)
    await page.fill('input[name="slug"]', articleSlug)
    await page.fill('textarea[name="content"]', 'Konten ini dibuat secara otomatis oleh skrip E2E Playwright.')
    await page.click('button[type="submit"]')

    // 6. Pastikan kembali ke daftar artikel dan tulisan baru ada di layar
    await expect(page).toHaveURL('http://localhost:3000/dashboard/articles')
    await expect(page.locator(`text=${articleTitle}`)).toBeVisible()

    // --- Pembersihan Data (Cleanup) ---
    // 7. Cari baris artikel yang baru dibuat dan buka menu dropdown aksinya
    const articleRow = page.locator('tr').filter({ hasText: articleTitle })
    await articleRow.getByRole('button', { name: 'Open menu' }).click()

    // 8. Klik tombol Delete untuk menghapus artikel dan mengamankan database dari polusi data
    await page.getByRole('menuitem', { name: 'Delete' }).click()

    // 9. Pastikan data artikel tersebut sudah bersih dari daftar tabel
    await expect(page.locator(`text=${articleTitle}`)).not.toBeVisible()
  })
})
