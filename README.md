# Lazy Gamer

Lazy Gamer’ın İngilizce ve Türkçe mobil oyun kataloğu. Rail Balance 3D Game, ilk oyun olarak ekli.

## Yerelde çalıştırma

```sh
node build.mjs
python3 -m http.server 8737 --bind 127.0.0.1 --directory dist
```

Tarayıcıda `http://127.0.0.1:8737` adresini açın. `dist/` klasörü, statik yayın için gereken tüm sayfaları ve görselleri içerir.

Yeni oyun için `src/games.json` dosyasına benzersiz bir `slug`, başlık, platform, açıklamalar ve kapak yolu ekleyin. Kapak ve varsa ekran görüntülerini `src/assets/` altında saklayın. Oyun, katalogda ve kendi sayfasında görünür. Doğrulanmış mağaza bağlantısı varsa `storeUrl` alanına eklenebilir.

## Rail Balance 3D Game

- App Review sayfası `/games/rail-balance-3d/review/` adresinde. Sayfa 1.0.0 (13) aday derlemesinin özelliklerini belgeliyor.
- Fiziksel cihaz videosu hazır olduğunda `review.recording` alanına `url`, `device`, `os` ve `build` değerlerini girin. Herkese açık bir HTTPS bağlantısı veya siteye eklenecek MP4 kullanılabilir. App Store Connect’e eklenen video için Notes metninde ek dosyanın adını belirtin.
- Uygulamanın gizlilik politikası `/privacy/`, Türkçe kopyası `/tr/privacy/` adresinde. İçerik 1.0.0 (13) ile sınırlı.
- App Store Connect için yerel [Notes taslağı](../App-Store-Connect-Notes.txt) ve [hazırlık listesi](../review-hazirlik.md) bu klasörün dışında.

## Görseller

Kapak, yerleşik ImageGen aracıyla oluşturuldu. Oyunun ürün sayfasındaki Sunset District ve Copper Canyon kareleri daha eski bir TestFlight kaydından alınmıştır.

Kapak istemi

```text
Use case: stylized-concept. Generate a landscape 16:9 editorial cover illustration for a 3D mobile rail skateboarding game. Wordless stylized cinematic 3D key art. On the right side a single skateboard and skateboarder in a low balanced stance are grinding along a narrow, elevated metal rail that curves through an urban park toward the right horizon. Side three-quarter action view, tiny sparks beneath the skateboard trucks, environmental dusk mist, textured dramatic dark basalt green and chartreuse light, memorable acid-green rail edging and pine-black shadows. Keep dark quiet open space across the left 42% for editorial website typography. The skateboard, body and rail alignment should be believable, the player faces the curve, distant structures are abstract urban architecture, no train tracks or spheres. No words, UI, logos, motion streak overlay or watermark. This is a stylized cover illustration, not a replica of app screenshots.
```
