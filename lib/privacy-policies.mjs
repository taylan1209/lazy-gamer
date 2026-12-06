import { games, languages } from './site.mjs';

const storageGuide = 'https://support.apple.com/en-us/108429';
const backupGuide = 'https://support.apple.com/en-us/108770';
const analyticsGuide = 'https://www.apple.com/legal/privacy/data/en/app-analytics/';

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

const policies = new Map([['rail-balance-3d', railBalance]]);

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
