# Lazy Gamer

Lazy Gamer’ın İngilizce ve Türkçe mobil oyun kataloğu. Rail Balance 3D Game, ilk oyun olarak ekli. Site Next.js App Router ile hazırlanır.

## Yerelde çalıştırma

```sh
npm ci
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın. `npm run build`, Next.js’in statik çıktısını `out/` klasörüne yazar.

Yeni bir oyun için `lib/games.json` dosyasına benzersiz bir `slug`, başlık, platform, açıklamalar ve kapak yolu ekleyin. Kapak ve ekran görüntülerini `public/assets/` altında tutun. Oyun, katalogda ve kendi sayfasında görünür. Mağaza bağlantısını `storeUrl` alanına ekleyebilirsiniz.

## Yayın

`main` dalına gönderilen değişiklikler, GitHub Actions üzerinden [GitHub Pages](https://taylan1209.github.io/lazy-gamer/) sitesini günceller. İş akışı yayın adresinin dizin önekini GitHub Pages ayarlarından alır.

## Rail Balance 3D Game

- App Review sayfası `/games/rail-balance-3d/review/` adresinde. Sayfa 1.0.0 (13) aday derlemesinin özelliklerini belgeliyor.
- Fiziksel cihaz videosu hazır olduğunda `review.recording` alanına `url`, `device`, `os` ve `build` değerlerini girin. Herkese açık bir HTTPS bağlantısı veya siteye eklenecek MP4 kullanılabilir. App Store Connect’e eklenen video için Notes metninde ek dosyanın adını belirtin.
- `/privacy/` ve `/tr/privacy/` tüm oyunların gizlilik politikalarına yönlendirir. Rail Balance 3D Game’in politikası `/privacy/rail-balance-3d/`, Türkçe kopyası `/tr/privacy/rail-balance-3d/` adresinde. Yeni bir oyun için `lib/privacy-policies.mjs` dosyasına oyunun `slug` değeriyle iki dilde bir politika ekleyin.
- App Store Connect için Notes taslağı ve hazırlık listesi yerel çalışma alanında, site deposunun dışında yer alıyor.

## Görseller

Kapak, yerleşik ImageGen aracıyla oluşturuldu. Oyunun ürün sayfasındaki Sunset District ve Copper Canyon kareleri daha eski bir TestFlight kaydından alınmıştır.

Kapak istemi

```text
Use case: stylized-concept. Generate a landscape 16:9 editorial cover illustration for a 3D mobile rail skateboarding game. Wordless stylized cinematic 3D key art. On the right side a single skateboard and skateboarder in a low balanced stance are grinding along a narrow, elevated metal rail that curves through an urban park toward the right horizon. Side three-quarter action view, tiny sparks beneath the skateboard trucks, environmental dusk mist, textured dramatic dark basalt green and chartreuse light, memorable acid-green rail edging and pine-black shadows. Keep dark quiet open space across the left 42% for editorial website typography. The skateboard, body and rail alignment should be believable, the player faces the curve, distant structures are abstract urban architecture, no train tracks or spheres. No words, UI, logos, motion streak overlay or watermark. This is a stylized cover illustration, not a replica of app screenshots.
```
