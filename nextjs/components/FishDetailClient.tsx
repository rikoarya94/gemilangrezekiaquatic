"use client";

import { useState, useTransition } from "react";
import { useCartStore } from "@/store/useCartStore";
import { addToCart } from "@/app/actions/cart";

export interface ImageProps {
  id: string;
  url: string;
  alt: string | null;
  featured: boolean;
}

export interface FishDetailProps {
  id: string;
  code: string;
  name: string;
  price: number;
  stock: number;
  description: string | null;
  productName: string;
  bloodline?: string | null;
  gender: string;
  size: number | null;
  age: number | null;
  images: ImageProps[];
}

export default function FishDetailClient({ fish, userId }: { fish: FishDetailProps, userId?: string }) {
  const [selectedImage, setSelectedImage] = useState<string>(
    fish.images.find((img) => img.featured)?.url || fish.images[0]?.url || ""
  );
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    if (fish.stock <= 0) {
      setMessage("Stok ikan ini sedang habis.");
      return;
    }

    if (userId) {
      startTransition(async () => {
        const res = await addToCart(userId, fish.id);
        if (res.success) {
          setMessage("Berhasil dimasukkan ke keranjang!");
        } else {
          setMessage(res.error || "Gagal menambahkan ke keranjang.");
        }
        setTimeout(() => setMessage(null), 3000);
      });
    } else {
      addItem({
        fishId: fish.id,
        name: fish.name,
        price: fish.price,
        image: selectedImage || fish.images[0]?.url || "",
      });

      setMessage("Berhasil dimasukkan ke keranjang!");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto p-6">
      {/* Kolom Kiri: Galeri Gambar */}
      <div className="space-y-4">
        <div className="border rounded-lg overflow-hidden bg-gray-50 aspect-square flex items-center justify-center relative">
          {selectedImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={selectedImage} alt={fish.name} className="object-cover w-full h-full" />
          ) : (
            <span className="text-gray-400">Tidak ada gambar</span>
          )}
        </div>
        
        {fish.images.length > 0 && (
          <div className="flex gap-2 overflow-x-auto py-2">
            {fish.images.map((img) => (
              <button
                key={img.id}
                onClick={() => setSelectedImage(img.url)}
                className={`w-20 h-20 border rounded-md overflow-hidden bg-gray-50 shrink-0 ${
                  selectedImage === img.url ? "border-blue-600 border-2" : "border-gray-200"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt={img.alt || fish.name} className="object-cover w-full h-full" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Kolom Kanan: Detail & Pembelian */}
      <div className="space-y-6">
        <div>
          <p className="text-sm text-gray-500 font-semibold mb-1 uppercase tracking-wider">{fish.productName}</p>
          <h1 className="text-3xl font-bold">{fish.name}</h1>
          <p className="text-2xl font-semibold text-blue-600 mt-2">
            Rp {fish.price.toLocaleString("id-ID")}
          </p>
        </div>

        {fish.description && (
          <div className="border-t border-b py-4">
            <h3 className="font-semibold text-gray-700">Deskripsi</h3>
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">{fish.description}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 py-4 border-b">
          <div>
            <span className="block text-sm text-gray-500">Kode</span>
            <span className="font-semibold text-gray-800">{fish.code}</span>
          </div>
          <div>
            <span className="block text-sm text-gray-500">Gender</span>
            <span className="font-semibold text-gray-800">{fish.gender}</span>
          </div>
          {fish.size && (
            <div>
              <span className="block text-sm text-gray-500">Ukuran</span>
              <span className="font-semibold text-gray-800">{fish.size} cm</span>
            </div>
          )}
          {fish.age && (
            <div>
              <span className="block text-sm text-gray-500">Usia</span>
              <span className="font-semibold text-gray-800">{fish.age} bulan</span>
            </div>
          )}
          {fish.bloodline && (
            <div className="col-span-2">
              <span className="block text-sm text-gray-500">Bloodline</span>
              <span className="font-semibold text-gray-800">{fish.bloodline}</span>
            </div>
          )}
        </div>

        <div className="space-y-4 pt-4">
          <p className="text-sm text-gray-500">
            Stok Tersedia: <span className="font-semibold text-gray-700">{fish.stock}</span>
          </p>

          <button
            onClick={handleAddToCart}
            disabled={fish.stock <= 0 || isPending}
            className="w-full bg-blue-600 hover:bg-blue-700 text-foreground transition-colors duration-500 font-bold py-3 rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isPending ? "Menambahkan..." : (fish.stock <= 0 ? "Stok Habis" : "Tambah ke Keranjang")}
          </button>

          {message && (
            <p className={`text-sm text-center ${message.includes("Berhasil") ? "text-green-600" : "text-red-600"}`}>
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
