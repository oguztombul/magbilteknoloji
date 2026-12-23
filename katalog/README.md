# Magbil Teknoloji kataloğu

17 sayfa, A4. Metin ve tasarım ayrıdır.

## PDF üretmek

```bash
cd katalog
npm install      # yalnızca ilk sefer, Google Chrome gerekir
npm run build    # out/ içindeki PDF'ler, sitedeki index.html ve magbil-teknoloji-katalog.pdf
npm run check    # taşma, çakışma, küçük yazı, ölçü ve eksik metin kontrolü
```

## Sitedeki /katalog sayfası

`index.html` ve `magbil-teknoloji-katalog.pdf` build çıktısıdır, elle düzenlenmez. Sunucuya bu ikisi ve `fonts/` yüklenir.

## Metin değiştirmek

`content/katalog.json` dosyasını düzenleyin, sonra `npm run build` ve `npm run check` çalıştırın. Çizimlerin içindeki kısa yazılar (Otel, Firewall, Lobi gibi) `src/pages-*.mjs` ve `src/building.mjs` dosyalarındadır.

## Tasarım kuralları

- Renkler siteden gelir: koyu `#1B1B19`, krem `#EDEAE1`, logo mavisi `#0756BD`, altın `#FFCF67`.
- Kablo açık zeminde mavi, koyu zeminde altındır. Yangın hattı koyu altınla ayrılır.
- Logo `../assets/` klasöründen okunur, yazı ailesi Archivo'dur (SIL OFL, `fonts/`).
- Cihazlar gerçek oranlarla ama marka ve model adı olmadan çizilir.

## Baskı dosyası

216 x 303 mm, her kenarda 3 mm taşma, TrimBox ve BleedBox tanımlı, fontlar gömülü, kesim işareti yok. Renkler **RGB**'dir. CMYK çevirisi için matbaanın ICC profili gerekir.
