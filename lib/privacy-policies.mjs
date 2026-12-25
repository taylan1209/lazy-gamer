import { games, languages } from './site.mjs';

const storageGuide = 'https://support.apple.com/en-us/108429';
const backupGuide = 'https://support.apple.com/en-us/108770';
const analyticsGuide = 'https://www.apple.com/legal/privacy/data/en/app-analytics/';
const googlePrivacy = 'https://policies.google.com/privacy';
const googlePartnerSites = 'https://policies.google.com/technologies/partner-sites';

const railBalance = {
  updated: '2026-12-06',
  en: {
    updatedLabel: 'Last updated December 6, 2026',
    scope: 'This policy covers Rail Balance 3D Game for iPhone and iPad, version 1.0.0 (build 13). Lazy Gamer publishes the game as an offline, single-player experience.',
    sections: [
      {
        id: 'on-device', title: 'Data stored on your device',
        paragraphs: [
          'As you play, the game creates and updates a local save. It records campaign progress, completed chapters, scores, earned coins and gems, unlocked items, missions, achievements, and reward streaks. The game reads this save to restore your progress and show your local records.',
          'When you change sound, touch sensitivity, or graphics quality, the game saves those choices locally so it can apply them the next time you play.',
        ],
      },
      {
        id: 'collection', title: 'Collection, sharing, and tracking',
        paragraphs: [
          'The app does not collect personal information or transmit your save, settings, or gameplay activity to Lazy Gamer or any third party. The game has no player account, online leaderboard, ads, in-app analytics, tracking, or purchases made with real money.',
          'The game packages its software libraries with the app and runs them on the device. It has no third-party service that receives gameplay or player data. Coins and gems are earned through play and used within the game.',
        ],
      },
      {
        id: 'deletion', title: 'Retention and deletion',
        paragraphs: [
          'The game keeps its local save while it is installed. To erase your progress and preferences from the device, go to Settings → General → iPhone Storage or iPad Storage → Rail Balance 3D Game → Delete App. Offload App preserves the app’s local data.',
          'You can delete the local save without contacting Lazy Gamer. The game has no account or server-side player record to delete. A device backup may contain a copy of app data, depending on your Apple backup settings. You can manage those backups separately.',
        ],
        links: [['Apple’s device storage guide', storageGuide], ['What iCloud Backup includes', backupGuide]],
      },
      {
        id: 'choices', title: 'Privacy choices and Apple diagnostics',
        paragraphs: [
          'The game has no tracking or app analytics consent setting. Apple separately manages system diagnostics and App Store analytics. Depending on your Apple settings, Apple may share aggregated or non-identifying usage statistics and crash information with the developer.',
          'You can change Apple’s analytics sharing in Settings → Privacy & Security → Analytics & Improvements. Apple manages TestFlight diagnostics under its beta testing terms.',
        ],
        links: [['Apple’s App Analytics privacy information', analyticsGuide]],
      },
      {
        id: 'updates', title: 'Policy updates',
        paragraphs: ['If a future release changes how the game handles data, this page will describe those changes and identify the version to which they apply.'],
      },
    ],
  },
  tr: {
    updatedLabel: 'Son güncelleme 6 Aralık 2026',
    scope: 'Bu politika, iPhone ve iPad için Rail Balance 3D Game’in 1.0.0 (13) derlemesini kapsar. Lazy Gamer oyunu çevrimdışı ve tek oyunculu olarak sunar.',
    sections: [
      {
        id: 'on-device', title: 'Cihazda saklanan veriler',
        paragraphs: [
          'Oynadığınızda oyun cihazınızda bir kayıt oluşturur ve günceller. Bu kayıt ilerlemeyi, tamamlanan bölümleri, puanları, kazanılan jeton ve mücevherleri, açılan öğeleri, görevleri, başarıları ve ödül serilerini içerir. Oyun bu kaydı ilerlemenizi geri yüklemek ve yerel rekorları göstermek için kullanır.',
          'Ses, dokunma hassasiyeti veya grafik kalitesi değiştiğinde oyun tercihlerinizi cihazda saklar ve bir sonraki açılışta uygular.',
        ],
      },
      {
        id: 'collection', title: 'Veri toplama, paylaşım ve izleme',
        paragraphs: [
          'Uygulama kişisel bilgi toplamaz. Oyun kaydınızı, ayarlarınızı veya oyun etkinliğinizi Lazy Gamer’a ya da üçüncü taraflara göndermez. Oyunda hesap, çevrimiçi sıralama, reklam, uygulama içi analiz, izleme veya gerçek parayla satın alma yoktur.',
          'Oyunun yazılım kütüphaneleri uygulamayla birlikte gelir ve cihazda çalışır. Oyun veya oyuncu verisi alan bir üçüncü taraf hizmeti bulunmaz. Jeton ve mücevherler oynayarak kazanılır ve oyun içinde kullanılır.',
        ],
      },
      {
        id: 'deletion', title: 'Saklama ve silme',
        paragraphs: [
          'Oyun yüklü kaldığı sürece yerel kayıt cihazda saklanır. İlerlemenizi ve tercihlerinizi cihazdan silmek için Ayarlar → Genel → iPhone veya iPad Saklama Alanı → Rail Balance 3D Game → Uygulamayı Sil yolunu izleyin. Uygulamayı boşaltma seçeneği yerel veriyi korur.',
          'Yerel kaydı Lazy Gamer’a başvurmadan silebilirsiniz. Oyun, silme talebi gerektiren bir hesap veya sunucu kaydı tutmaz. Apple yedekleme ayarlarınıza bağlı olarak cihaz yedeği uygulama verilerinin bir kopyasını içerebilir. Bu yedekleri ayrıca yönetebilirsiniz.',
        ],
        links: [['Apple cihaz saklama alanı kılavuzu', storageGuide], ['iCloud yedeklemesinin kapsamı', backupGuide]],
      },
      {
        id: 'choices', title: 'Gizlilik tercihleri ve Apple tanı verileri',
        paragraphs: [
          'Oyunda izleme veya uygulama içi analiz için bir izin ayarı bulunmaz. Sistem tanı verilerini ve App Store analizlerini Apple yönetir. Apple tercihleriniz izin verdiğinde geliştiriciyle toplulaştırılmış veya kimliğinizi belirlemeyen kullanım istatistikleri ve çökme bilgileri paylaşabilir.',
          'Apple’ın analiz paylaşımı tercihlerini Ayarlar → Gizlilik ve Güvenlik → Analiz ve İyileştirmeler bölümünden değiştirebilirsiniz. Apple, TestFlight tanı verilerini kendi beta testi koşullarına göre yönetir.',
        ],
        links: [['Apple’ın Uygulama Analizi gizlilik bilgileri', analyticsGuide]],
      },
      {
        id: 'updates', title: 'Politika güncellemeleri',
        paragraphs: ['Gelecekteki bir sürüm oyunun veri işleme biçimini değiştirirse, bu sayfada değişikliği ve geçerli olduğu sürümü açıklayacağız.'],
      },
    ],
  },
};

const pawzorbit = {
  updated: '2026-12-16',
  en: {
    updatedLabel: 'Last updated December 16, 2026',
    scope: 'This policy covers PAWZORBIT for iPhone and iPad, version 1.0.0 (build 1). Lazy Gamer publishes PAWZORBIT as a single-player tower defense game that requires no player account.',
    sections: [
      {
        id: 'on-device', title: 'Data stored on your device',
        paragraphs: [
          'PAWZORBIT saves your game progress locally on your device in pawzorbit_profile.json. This local save stores unlocked stages (1–50), earned stars, your in-game credit balance, unlocked heroes, hero levels and specialization choices (Tempo or Focus), your Endless Orbit record, Weekly Festival state, and your language, audio, graphics, and accessibility preferences.',
          'Lazy Gamer does not transmit, collect, or store this local save file on Lazy Gamer servers.',
        ],
      },
      {
        id: 'advertising', title: 'Advertising and third-party services (Google AdMob)',
        paragraphs: [
          'To offer PAWZORBIT free of charge, the app integrates the Google Mobile Ads SDK (Google AdMob). Stages 1–3 are completely ad-free. Starting from Stage 4, PAWZORBIT offers optional rewarded videos (1 second watched = 1 credit to unlock or upgrade heroes) and displays paced interstitial ads, including before giant boss battles every 5 stages.',
          'Google AdMob may process data for ad delivery, frequency capping, fraud prevention, performance measurement, and—only with your permission—personalized advertising. This data may include IP address and approximate location, device information, crash and performance diagnostics, ad interactions, and your Advertising Identifier (IDFA) only if you grant iOS App Tracking Transparency (ATT) permission.',
          'You can decline or revoke ATT permission at any time in iOS Settings → Privacy & Security → Tracking. Even without tracking permission, PAWZORBIT remains fully playable and displays only non-personalized ads. In applicable regions such as the EEA, the United Kingdom, and Switzerland, PAWZORBIT presents Google’s User Messaging Platform (UMP) consent form; you can review or update your choices anytime inside the game under Settings → Privacy & Ad Preferences.',
        ],
        links: [
          ['Google Privacy Policy', googlePrivacy],
          ['How Google uses information from sites or apps that use our services', googlePartnerSites],
        ],
      },
      {
        id: 'collection', title: 'No account, purchases, or developer tracking',
        paragraphs: [
          'PAWZORBIT has no player account, login screen, online chat, user-generated content, or real-money in-app purchases (IAP). Lazy Gamer does not operate a custom backend server or external developer analytics service for the game.',
          'In-game credits are earned solely through gameplay progression and optional rewarded videos and are used exclusively inside PAWZORBIT.',
        ],
      },
      {
        id: 'deletion', title: 'Retention and deletion',
        paragraphs: [
          'Local game data stays on your device while PAWZORBIT is installed. You can delete your local data in two ways: (1) inside the game via Settings → Reset Progress, or (2) in iOS Settings → General → iPhone Storage or iPad Storage → PAWZORBIT → Delete App. Offload App preserves the app’s local data.',
          'Because PAWZORBIT has no player account or Lazy Gamer server record, you can erase all local progress without contacting Lazy Gamer. Depending on your Apple backup settings, a device backup may contain a copy of app data, which you can manage separately.',
        ],
        links: [['Apple’s device storage guide', storageGuide], ['What iCloud Backup includes', backupGuide]],
      },
      {
        id: 'choices', title: 'Privacy choices and Apple diagnostics',
        paragraphs: [
          'Alongside PAWZORBIT’s in-app privacy preferences and iOS Tracking controls, Apple separately manages system diagnostics and App Store analytics. Depending on your Apple settings, Apple may share aggregated or non-identifying usage statistics and crash information with the developer.',
          'You can change Apple’s analytics sharing in Settings → Privacy & Security → Analytics & Improvements.',
        ],
        links: [['Apple’s App Analytics privacy information', analyticsGuide]],
      },
      {
        id: 'updates', title: 'Policy updates and contact',
        paragraphs: [
          'If a future release changes how PAWZORBIT handles data or third-party advertising services, this page will describe those changes and identify the version to which they apply.',
          'For privacy or support questions regarding PAWZORBIT, reach Lazy Gamer via the developer support link on the PAWZORBIT App Store product page or through lazygamer.online.',
        ],
      },
    ],
  },
  tr: {
    updatedLabel: 'Son güncelleme 16 Aralık 2026',
    scope: 'Bu politika, iPhone ve iPad için PAWZORBIT’in 1.0.0 (1) sürümünü kapsar. Lazy Gamer oyunu hesap gerektirmeyen tek oyunculu bir kule savunma oyunu olarak yayınlar.',
    sections: [
      {
        id: 'on-device', title: 'Cihazınızda saklanan veriler',
        paragraphs: [
          'PAWZORBIT oyun ilerlemenizi cihazınızda yerel olarak pawzorbit_profile.json dosyasında saklar. Bu kayıt açılan bölümleri (1–50), kazanılan yıldızları, kredi bakiyenizi, açılan kahramanları, kahraman seviyelerini ve uzmanlık seçimlerini (Tempo/Odak), Sonsuz Mod rekorunu, Haftalık Festival durumunu ve dil, ses, grafik ile erişilebilirlik ayarlarınızı içerir.',
          'Lazy Gamer bu yerel kayıt dosyasını kendi sunucularına aktarmaz, toplamaz ve saklamaz.',
        ],
      },
      {
        id: 'advertising', title: 'Reklamlar ve üçüncü taraf hizmetler (Google AdMob)',
        paragraphs: [
          'PAWZORBIT, ücretsiz olarak sunulabilmesi için Google Mobile Ads SDK (Google AdMob) kullanır. İlk 3 bölüm tamamen reklamsızdır. 4. bölümden itibaren yeni kahraman açma veya geliştirme için isteğe bağlı ödüllü videolar (1 sn = 1 kredi) ve her 5. bölümdeki patron savaşı girişi ile belirli aralıklarla kısa geçiş reklamları gösterilir.',
          'Google AdMob; reklam sunumu, sıklık sınırlama, dolandırıcılık önleme ve (izin verirseniz) kişiselleştirilmiş reklamlar için IP adresi / yaklaşık konum, cihaz bilgileri, çökme/performans tanı verileri, reklam etkileşimleri ve yalnızca iOS App Tracking Transparency (ATT) izni verirseniz reklam kimliği (IDFA) işleyebilir.',
          'iOS üzerinde ATT izni reddedilebilir veya dilediğiniz zaman Ayarlar → Gizlilik ve Güvenlik → Takip bölümünden kapatılabilir. İzin vermeseniz bile PAWZORBIT kesintisiz oynanabilir ve yalnızca kişiselleştirilmemiş reklamlar gösterilir. AEA, Birleşik Krallık ve İsviçre gibi bölgelerde Google UMP rıza formu gösterilir; tercihlerinizi oyun içinden Ayarlar → Gizlilik ve Reklam Tercihleri menüsünden dilediğiniz zaman değiştirebilirsiniz.',
        ],
        links: [
          ['Google Gizlilik Politikası', googlePrivacy],
          ['Google’ın hizmetlerimizi kullanan site veya uygulamalardan gelen bilgileri kullanma biçimi', googlePartnerSites],
        ],
      },
      {
        id: 'collection', title: 'Hesap, ödeme ve geliştirici takibi yok',
        paragraphs: [
          'PAWZORBIT’te oyuncu hesabı, giriş ekranı, çevrimiçi sohbet, kullanıcı üretimi içerik (UGC), gerçek parayla uygulama içi satın alma (IAP) veya Lazy Gamer’a ait harici bir analitik/sunucu bulunmaz.',
          'Oyun içi krediler yalnızca oyun içi ilerleme ve isteğe bağlı ödüllü videolarla kazanılır ve yalnızca PAWZORBIT içinde kullanılır.',
        ],
      },
      {
        id: 'deletion', title: 'Saklama ve silme',
        paragraphs: [
          'Yerel oyun verileri uygulama yüklü olduğu sürece cihazda kalır. Verileri silmenin iki yolu vardır: (1) Oyun içinden Ayarlar → İlerlemeyi Sıfırla seçeneğini kullanmak veya (2) iOS Ayarlar → Genel → iPhone/iPad Saklama Alanı → PAWZORBIT → Uygulamayı Sil yolunu izlemek. Uygulamayı boşaltma seçeneği yerel veriyi korur.',
          'Oyun, silme talebi gerektiren bir hesap veya Lazy Gamer sunucu kaydı tutmaz. Apple yedekleme ayarlarınıza bağlı olarak cihaz yedeği uygulama verilerinin bir kopyasını içerebilir; bu yedekleri ayrıca yönetebilirsiniz.',
        ],
        links: [['Apple cihaz saklama alanı kılavuzu', storageGuide], ['iCloud yedeklemesinin kapsamı', backupGuide]],
      },
      {
        id: 'choices', title: 'Gizlilik tercihleri ve Apple tanıları',
        paragraphs: [
          'Oyun içi gizlilik ve reklam tercihleri ile iOS Takip ayarlarına ek olarak, sistem tanı verilerini ve App Store analizlerini Apple yönetir. Apple tercihleriniz izin verdiğinde geliştiriciyle toplulaştırılmış veya kimliğinizi belirlemeyen kullanım istatistikleri ve çökme bilgileri paylaşabilir.',
          'Apple’ın analiz paylaşımı tercihlerini Ayarlar → Gizlilik ve Güvenlik → Analiz ve İyileştirmeler bölümünden değiştirebilirsiniz.',
        ],
        links: [['Apple’ın Uygulama Analizi gizlilik bilgileri', analyticsGuide]],
      },
      {
        id: 'updates', title: 'Politika güncellemeleri ve iletişim',
        paragraphs: [
          'Gelecek sürümlerde PAWZORBIT’in veri işleme biçimi veya üçüncü taraf reklam hizmetleri değişirse, bu sayfa değişikliği ve geçerli olduğu sürüm bilgisini açıklayacak şekilde güncellenecektir.',
          'PAWZORBIT ile ilgili gizlilik veya destek soruları için PAWZORBIT App Store ürün sayfasındaki geliştirici destek bağlantısı üzerinden veya lazygamer.online üzerinden Lazy Gamer’a ulaşabilirsiniz.',
        ],
      },
    ],
  },
};

const policies = new Map([
  ['rail-balance-3d', railBalance],
  ['pawzorbit', pawzorbit],
]);

export const gamesWithPolicies = games.filter(game => policies.has(game.slug));

export function getPrivacyPolicy(slug) {
  return policies.get(slug);
}

export function privacyIndexPath(lang) {
  return `${languages[lang].home}privacy/`;
}

export function privacyPolicyPath(game, lang) {
  return `${privacyIndexPath(lang)}${game.slug}/`;
}
