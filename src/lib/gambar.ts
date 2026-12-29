/** Mengecilkan gambar dari HP atau komputer menjadi JPEG kecil, supaya muat disimpan di browser. Gagal kalau berkasnya bukan gambar yang bisa dibuka. */
export async function kecilkanGambar(berkas: File, sisi = 900): Promise<string> {
  const asli = await createImageBitmap(berkas);
  const skala = Math.min(1, sisi / Math.max(asli.width, asli.height));
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.max(1, Math.round(asli.width * skala));
  kanvas.height = Math.max(1, Math.round(asli.height * skala));
  const c = kanvas.getContext("2d")!;
  c.fillStyle = "#fff"; // latar PNG transparan
  c.fillRect(0, 0, kanvas.width, kanvas.height);
  c.drawImage(asli, 0, 0, kanvas.width, kanvas.height);
  asli.close();
  return kanvas.toDataURL("image/jpeg", 0.72);
}
