/**
 * Complete 10-Unit Curriculum Data (Kurikulum Merdeka - Fase C - Kelas 5 SD)
 * Based on "My Next Words Grade 5" (Semester 1: Units 1-5 & Semester 2: Units 6-10)
 */
const CHAPTERS_DATA = [
  {
    id: 1,
    slug: 'what-delicious-bakso',
    titleEn: 'What Delicious Bakso!',
    titleId: 'Rasa Makanan & Minuman',
    badge: '🍜',
    color: '#ff6b6b',
    bgSoft: '#fff5f5',
    goal: 'Anak dapat mengidentifikasi, menyebutkan, dan membuat kalimat tentang rasa berbagai makanan dan minuman (sweet, bitter, salty, sour).',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'What delicious bakso! How does the bakso taste, Cici?', id: 'Betapa lezatnya bakso ini! Bagaimana rasa baksonya, Cici?' },
      { speaker: 'Cici', avatar: 'kid_cici', en: 'The bakso is salty and savory! But this lime is very sour, and the honey is sweet.', id: 'Baksonya asin dan gurih! Tapi jeruk nipis ini sangat asam, dan madunya manis.' }
    ],
    vocab: [
      { en: 'Sweet', read: 'swit', id: 'Manis', icon: 'taste_sweet' },
      { en: 'Bitter', read: 'bi-ter', id: 'Pahit', icon: 'taste_bitter' },
      { en: 'Salty', read: 'sol-ti', id: 'Asin', icon: 'taste_salty' },
      { en: 'Sour', read: 'sau-er', id: 'Asam', icon: 'taste_sour' },
      { en: 'Bakso', read: 'bak-so', id: 'Bakso (gurih/asin)', icon: 'food_bakso' },
      { en: 'Lime', read: 'laim', id: 'Jeruk nipis (asam)', icon: 'food_lime' },
      { en: 'Honey', read: 'ha-ni', id: 'Madu (manis)', icon: 'food_honey' },
      { en: 'Black coffee', read: 'blek ko-fi', id: 'Kopi hitam (pahit)', icon: 'food_coffee' }
    ],
    game: {
      type: 'taste_kitchen',
      title: 'Dapur Uji Rasa Makanan!',
      instruction: 'Pilih rasa (Sweet, Salty, Sour, atau Bitter), lalu ketuk makanan/minuman yang sesuai untuk mendengar kalimat rasanya!'
    },
    quiz: [
      {
        q: 'Madu dan kue cokelat memiliki rasa manis. Dalam Bahasa Inggris "manis" adalah...',
        promptIcon: 'food_honey',
        options: [
          { label: 'Sweet', icon: 'taste_sweet', correct: true },
          { label: 'Sour', icon: 'taste_sour', correct: false },
          { label: 'Bitter', icon: 'taste_bitter', correct: false }
        ]
      },
      {
        q: 'Buah jeruk nipis (lime) terasa sangat asam! Kalimat yang tepat adalah "The lime is..."',
        promptIcon: 'food_lime',
        options: [
          { label: 'Salty', icon: 'taste_salty', correct: false },
          { label: 'Sour', icon: 'taste_sour', correct: true },
          { label: 'Sweet', icon: 'taste_sweet', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Rasa apakah yang disebutkan?',
        promptSpeak: 'Black coffee and bitter melon taste bitter.',
        options: [
          { label: 'Bitter (Pahit)', icon: 'taste_bitter', correct: true },
          { label: 'Sweet (Manis)', icon: 'taste_sweet', correct: false },
          { label: 'Salty (Asin)', icon: 'taste_salty', correct: false }
        ]
      },
      {
        q: 'Garam (salt) dan bakso kuah terasa asin/gurih. Kata rasa untuk garam adalah...',
        promptIcon: 'food_salt',
        options: [
          { label: 'Sour', icon: 'taste_sour', correct: false },
          { label: 'Bitter', icon: 'taste_bitter', correct: false },
          { label: 'Salty', icon: 'taste_salty', correct: true }
        ]
      }
    ]
  },

  {
    id: 2,
    slug: 'i-want-an-ice-cream-cone',
    titleEn: 'I Want an Ice Cream Cone',
    titleId: 'Satuan Makanan & Minuman',
    badge: '🍦',
    color: '#ff922b',
    bgSoft: '#fff4e6',
    goal: 'Anak dapat menyebutkan takaran/satuan makanan dan minuman (quantifying nouns) seperti an ice cream cone, a bottle of water, a hand of bananas, a bar of chocolate, dan a loaf of bread.',
    dialogue: [
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'I am hungry! I want an ice cream cone and a bar of chocolate, please.', id: 'Aku lapar! Aku mau satu es krim kerucut dan sebatang cokelat, ya.' },
      { speaker: 'Made', avatar: 'kid_made', en: 'I want a bottle of water, a loaf of bread, and a hand of bananas for our picnic!', id: 'Aku mau sebotol air, sebongkah roti, dan sesisir pisang untuk piknik kita!' }
    ],
    vocab: [
      { en: 'An ice cream cone', read: 'en ais krim koun', id: 'Satu es krim kerucut', icon: 'quant_ice_cream_cone' },
      { en: 'A bottle of water', read: 'e bo-tel ov wo-ter', id: 'Sebotol air putih', icon: 'quant_water_bottle' },
      { en: 'A hand of bananas', read: 'e hend ov be-na-nas', id: 'Sesisir pisang', icon: 'quant_bananas' },
      { en: 'A bar of chocolate', read: 'e bar ov co-klet', id: 'Sebatang cokelat', icon: 'quant_chocolate_bar' },
      { en: 'A loaf of bread', read: 'e louf ov bred', id: 'Sebongkah roti', icon: 'quant_bread_loaf' },
      { en: 'A bowl of bakso', read: 'e boul ov bak-so', id: 'Semangkuk bakso', icon: 'food_bakso' },
      { en: 'A glass of orange juice', read: 'e glas ov o-renj jus', id: 'Segelas jus jeruk', icon: 'quant_orange_juice' },
      { en: 'A slice of pizza', read: 'e slais ov pit-sa', id: 'Sepotong pizza', icon: 'quant_pizza_slice' }
    ],
    game: {
      type: 'quantifier_shop',
      title: 'Pasangkan Satuan Makanan & Minuman!',
      instruction: 'Pilih satuan yang tepat (a bottle of, a hand of, a bar of, a loaf of, a glass of), lalu ketuk gambar makanan/minumannya!'
    },
    quiz: [
      {
        q: 'Ibu membeli sesisir pisang di pasar. Dalam Bahasa Inggris disebut...',
        promptIcon: 'quant_bananas',
        options: [
          { label: 'A hand of bananas', icon: 'quant_bananas', correct: true },
          { label: 'A loaf of bananas', icon: 'quant_bread_loaf', correct: false },
          { label: 'A bottle of bananas', icon: 'quant_water_bottle', correct: false }
        ]
      },
      {
        q: 'Sebatang cokelat dalam Bahasa Inggris yang tepat adalah...',
        promptIcon: 'quant_chocolate_bar',
        options: [
          { label: 'A glass of chocolate', icon: 'quant_orange_juice', correct: false },
          { label: 'A bar of chocolate', icon: 'quant_chocolate_bar', correct: true },
          { label: 'A bowl of chocolate', icon: 'food_bakso', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Makanan apakah yang diinginkan Made?',
        promptSpeak: 'I want a loaf of bread and a bottle of water.',
        options: [
          { label: 'A loaf of bread', icon: 'quant_bread_loaf', correct: true },
          { label: 'An ice cream cone', icon: 'quant_ice_cream_cone', correct: false },
          { label: 'A slice of pizza', icon: 'quant_pizza_slice', correct: false }
        ]
      },
      {
        q: 'Jika kamu ingin minum sebotol air putih, kamu berkata "I want..."',
        promptIcon: 'quant_water_bottle',
        options: [
          { label: 'A bar of water', icon: 'quant_chocolate_bar', correct: false },
          { label: 'A hand of water', icon: 'quant_bananas', correct: false },
          { label: 'A bottle of water', icon: 'quant_water_bottle', correct: true }
        ]
      }
    ]
  },

  {
    id: 3,
    slug: 'how-much-is-it',
    titleEn: 'How Much Is It?',
    titleId: 'Menanyakan & Menyebutkan Harga',
    badge: '💰',
    color: '#fab005',
    bgSoft: '#fff9db',
    goal: 'Anak dapat menanyakan dan menyebutkan harga makanan/minuman dalam Rupiah (two thousand rupiahs, seven hundred rupiahs, eleven thousand rupiahs) serta membaca daftar menu restoran.',
    dialogue: [
      { speaker: 'Ujang', avatar: 'kid_ujang', en: 'How much is a bowl of bakso and a glass of orange juice?', id: 'Berapa harga semangkuk bakso dan segelas jus jeruk?' },
      { speaker: 'Mrs. Neneng', avatar: 'mom_neneng', en: 'A bowl of bakso is 5,000 rupiahs, and a glass of orange juice is 2,000 rupiahs!', id: 'Semangkuk bakso harganya 5.000 rupiah, dan segelas jus jeruk 2.000 rupiah!' }
    ],
    vocab: [
      { en: '11,000 rupiahs', read: 'i-le-ven thau-zend ru-pi-as', id: 'A kilo of sugar (Rp11.000)', price: '11.000', bg: '#7950f2' },
      { en: '6,000 rupiahs', read: 'siks thau-zend ru-pi-as', id: 'A plate of gado-gado (Rp6.000)', price: '6.000', bg: '#40c057' },
      { en: '5,000 rupiahs', read: 'faiv thau-zend ru-pi-as', id: 'A bowl of bakso (Rp5.000)', price: '5.000', bg: '#ff6b6b' },
      { en: '2,000 rupiahs', read: 'tu thau-zend ru-pi-as', id: 'Two thousand rupiahs (Rp2.000)', price: '2.000', bg: '#ff922b' },
      { en: '700 rupiahs', read: 'se-ven han-dred ru-pi-as', id: 'Seven hundred rupiahs (Rp700)', price: '700', bg: '#339af0' },
      { en: 'A kilo of sugar', read: 'e ki-lo ov syu-ger', id: 'Sekilo gula', icon: 'price_sugar_kilo' },
      { en: 'A plate of gado-gado', read: 'e pleit ov ga-do ga-do', id: 'Sepiring gado-gado', icon: 'price_gado_gado' },
      { en: 'Restaurant menu', read: 'res-to-ran me-nyu', id: 'Daftar menu restoran', icon: 'price_menu_board' }
    ],
    game: {
      type: 'canteen_price_menu',
      title: 'Kantin Sekolah & Kasir Rupiah!',
      instruction: 'Ketuk menu makanan/minuman untuk memesan, dengarkan harganya dalam Bahasa Inggris, dan hitung total belanjaanmu!'
    },
    quiz: [
      {
        q: 'Harga sepiring gado-gado adalah Rp6.000. Kalimat Bahasa Inggrisnya adalah...',
        promptIcon: 'price_gado_gado',
        options: [
          { label: 'A plate of gado-gado is six thousand rupiahs.', price: '6.000', bg: '#40c057', correct: true },
          { label: 'A plate of gado-gado is six hundred rupiahs.', price: '600', bg: '#339af0', correct: false },
          { label: 'A plate of gado-gado is sixteen thousand rupiahs.', price: '16.000', bg: '#7950f2', correct: false }
        ]
      },
      {
        q: '"It is seven hundred rupiahs" berarti harganya adalah...',
        promptIcon: 'price_rupiah',
        options: [
          { label: 'Rp7.000', price: '7.000', bg: '#ff922b', correct: false },
          { label: 'Rp700', price: '700', bg: '#339af0', correct: true },
          { label: 'Rp70.000', price: '70.000', bg: '#ff6b6b', correct: false }
        ]
      },
      {
        q: 'Dengarkan harganya! Berapa harga sekilo gula (a kilo of sugar)?',
        promptSpeak: 'A kilo of sugar is eleven thousand rupiahs.',
        options: [
          { label: 'Rp11.000', price: '11.000', bg: '#7950f2', correct: true },
          { label: 'Rp2.000', price: '2.000', bg: '#ff922b', correct: false },
          { label: 'Rp5.000', price: '5.000', bg: '#ff6b6b', correct: false }
        ]
      },
      {
        q: 'Semangkuk bakso (Rp5.000) + segelas jus jeruk (Rp2.000) = Rp7.000. Dalam Bahasa Inggris disebut...',
        promptIcon: 'food_bakso',
        options: [
          { label: 'Five thousand rupiahs', price: '5.000', bg: '#ff6b6b', correct: false },
          { label: 'Two thousand rupiahs', price: '2.000', bg: '#ff922b', correct: false },
          { label: 'Seven thousand rupiahs', price: '7.000', bg: '#40c057', correct: true }
        ]
      }
    ]
  },

  {
    id: 4,
    slug: 'ive-got-a-stomachache',
    titleEn: "I've Got a Stomachache",
    titleId: 'Masalah Kesehatan Umum',
    badge: '🩺',
    color: '#40c057',
    bgSoft: '#ebfbee',
    goal: 'Anak dapat mengidentifikasi dan mengungkapkan berbagai keluhan kesehatan sehari-hari (stomachache, sore eyes, headache, toothache, sore throat, cold).',
    dialogue: [
      { speaker: 'Doctor', avatar: 'doctor_nurse', en: 'What is the matter, Ujang? Why are you holding your stomach?', id: 'Ada apa, Ujang? Mengapa kamu memegangi perutmu?' },
      { speaker: 'Ujang', avatar: 'kid_ujang', en: "I've got a stomachache, Doctor. And Made has a toothache and a cold.", id: 'Aku sakit perut, Dokter. Dan Made sedang sakit gigi dan pilek.' }
    ],
    vocab: [
      { en: 'Stomachache', read: 'sta-mek-eik', id: 'Sakit perut', icon: 'health_stomachache' },
      { en: 'Sore eyes', read: 'sor aiz', id: 'Sakit mata / mata perih', icon: 'health_sore_eyes' },
      { en: 'Headache', read: 'hed-eik', id: 'Sakit kepala', icon: 'health_headache' },
      { en: 'Toothache', read: 'tuth-eik', id: 'Sakit gigi', icon: 'health_toothache' },
      { en: 'Sore throat', read: 'sor throut', id: 'Sakit tenggorokan', icon: 'health_sore_throat' },
      { en: 'Cold', read: 'kould', id: 'Pilek / flu', icon: 'health_cold' },
      { en: 'Cough', read: 'kof', id: 'Batuk', icon: 'health_cough' },
      { en: 'Medicine', read: 'me-di-sin', id: 'Obat', icon: 'health_medicine' }
    ],
    game: {
      type: 'clinic_doctor',
      title: 'Klinik UKS Sekolah — Cek Pasien!',
      instruction: 'Ketuk setiap keluhan kesehatan di UKS untuk mendengarkan kalimat "I have a..." dan saran perawatannya!'
    },
    quiz: [
      {
        q: 'Ujang memegangi perutnya karena makan terlalu pedas. Keluhan Ujang adalah...',
        promptIcon: 'health_stomachache',
        options: [
          { label: 'Stomachache', icon: 'health_stomachache', correct: true },
          { label: 'Toothache', icon: 'health_toothache', correct: false },
          { label: 'Sore eyes', icon: 'health_sore_eyes', correct: false }
        ]
      },
      {
        q: 'Gigi Made sakit karena lupa menggosok gigi sebelum tidur. Dalam Bahasa Inggris disebut...',
        promptIcon: 'health_toothache',
        options: [
          { label: 'Headache', icon: 'health_headache', correct: false },
          { label: 'Toothache', icon: 'health_toothache', correct: true },
          { label: 'Cold', icon: 'health_cold', correct: false }
        ]
      },
      {
        q: 'Dengarkan keluhannya! Sakit apakah yang dialami anak ini?',
        promptSpeak: 'I have a sore throat. I need warm water.',
        options: [
          { label: 'Sore throat (Sakit tenggorokan)', icon: 'health_sore_throat', correct: true },
          { label: 'Sore eyes (Sakit mata)', icon: 'health_sore_eyes', correct: false },
          { label: 'Headache (Sakit kepala)', icon: 'health_headache', correct: false }
        ]
      },
      {
        q: 'Hidung berair dan bersin-bersin karena kehujanan disebut...',
        promptIcon: 'health_cold',
        options: [
          { label: 'Stomachache', icon: 'health_stomachache', correct: false },
          { label: 'Toothache', icon: 'health_toothache', correct: false },
          { label: 'Cold', icon: 'health_cold', correct: true }
        ]
      }
    ]
  },

  {
    id: 5,
    slug: 'what-a-nice-skirt',
    titleEn: 'What a Nice Skirt!',
    titleId: 'Jenis-Jenis Pakaian',
    badge: '👗',
    color: '#e64980',
    bgSoft: '#fff0f6',
    goal: 'Anak dapat menyebutkan berbagai jenis pakaian (skirt, blouse, shoes, hat, socks, trousers, long dress, uniform, shorts, tie, t-shirt) dan menceritakan pakaian yang dikenakan seseorang.',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'What a nice skirt! What does Cici wear to the party?', id: 'Bagus sekali roknya! Apa yang dipakai Cici ke pesta?' },
      { speaker: 'Cici', avatar: 'kid_cici', en: 'She wears a pink blouse, a long dress, and white shoes. Joshua wears a t-shirt and a pair of trousers!', id: 'Dia memakai blus merah muda, gaun panjang, dan sepatu putih. Joshua memakai kaus dan celana panjang!' }
    ],
    vocab: [
      { en: 'Skirt', read: 'skert', id: 'Rok', icon: 'cloth_skirt' },
      { en: 'Blouse', read: 'blaus', id: 'Blus / baju atasan', icon: 'cloth_blouse' },
      { en: 'Uniform', read: 'yu-ni-form', id: 'Seragam sekolah', icon: 'cloth_uniform' },
      { en: 'A pair of trousers', read: 'e per ov trau-zerz', id: 'Celana panjang', icon: 'cloth_trousers' },
      { en: 'A long dress', read: 'e long dres', id: 'Gaun panjang', icon: 'cloth_long_dress' },
      { en: 'T-shirt & Shorts', read: 'ti-syert end syorts', id: 'Kaus & Celana pendek', icon: 'cloth_tshirt' },
      { en: 'Shoes & Socks', read: 'syuz end soks', id: 'Sepatu & Kaus kaki', icon: 'cloth_shoes' },
      { en: 'Hat & Tie', read: 'het end tai', id: 'Topi & Dasi', icon: 'cloth_tie' }
    ],
    game: {
      type: 'dress_up_wardrobe',
      title: 'Studio Lemari Pakaian Keren!',
      instruction: 'Pilih tokoh (Aisyah, Cici, Made, atau Joshua), lalu ketuk pakaian yang dikenakannya untuk mendengar kalimat "What does she/he wear?"'
    },
    quiz: [
      {
        q: 'Pada hari Senin ke sekolah, kita memakai seragam merah-putih. "Seragam" dalam Bahasa Inggris adalah...',
        promptIcon: 'cloth_uniform',
        options: [
          { label: 'Uniform', icon: 'cloth_uniform', correct: true },
          { label: 'Long dress', icon: 'cloth_long_dress', correct: false },
          { label: 'Shorts', icon: 'cloth_shorts', correct: false }
        ]
      },
      {
        q: 'Lihat gambar celana panjang ini! Cara menyebutkannya yang benar adalah...',
        promptIcon: 'cloth_trousers',
        options: [
          { label: 'A hat', icon: 'cloth_hat', correct: false },
          { label: 'A pair of trousers', icon: 'cloth_trousers', correct: true },
          { label: 'A blouse', icon: 'cloth_blouse', correct: false }
        ]
      },
      {
        q: 'Dengarkan pertanyaannya! Pakaian manakah yang dipakai Aisyah?',
        promptSpeak: 'What does she wear? She wears a nice skirt and a tie.',
        options: [
          { label: 'A skirt and a tie', icon: 'cloth_skirt', correct: true },
          { label: 'Socks and shorts', icon: 'cloth_socks', correct: false },
          { label: 'A hat and shoes', icon: 'cloth_hat', correct: false }
        ]
      },
      {
        q: 'Sebelum memakai sepatu, kita memakai kaus kaki. "Kaus kaki" dalam Bahasa Inggris adalah...',
        promptIcon: 'cloth_socks',
        options: [
          { label: 'Tie', icon: 'cloth_tie', correct: false },
          { label: 'Blouse', icon: 'cloth_blouse', correct: false },
          { label: 'Socks', icon: 'cloth_socks', correct: true }
        ]
      }
    ]
  },

  {
    id: 6,
    slug: 'parts-of-our-body-that-work-together',
    titleEn: 'Parts of Our Body That Work Together',
    titleId: 'Bagian Tubuh & Fungsinya',
    badge: '👂',
    color: '#7950f2',
    bgSoft: '#f3f0ff',
    goal: 'Anak dapat menyebutkan bagian-bagian tubuh (hair, eyes, nose, ears, chin, cheek, mouth, hands, feet) serta menjelaskan fungsinya dalam aktivitas sehari-hari.',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'I use my headset on my ears to listen to the music, and I use my eyes to read a book!', id: 'Aku memakai headset di telingaku untuk mendengarkan musik, dan aku memakai mataku untuk membaca buku!' },
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'Look! They use their nose to smell the rose, and they use their hands to write.', id: 'Lihat! Mereka menggunakan hidung untuk mencium bunga mawar, dan tangan untuk menulis.' }
    ],
    vocab: [
      { en: 'Hair', read: 'her', id: 'Rambut', icon: 'body_hair' },
      { en: 'Eyes', read: 'aiz', id: 'Mata (untuk melihat)', icon: 'body_eyes' },
      { en: 'Nose', read: 'nouz', id: 'Hidung (untuk mencium bau)', icon: 'body_nose' },
      { en: 'Ears', read: 'ierz', id: 'Telinga (untuk mendengar)', icon: 'body_ears_headset' },
      { en: 'Chin & Cheek', read: 'cin end cik', id: 'Dagu & Pipi', icon: 'body_chin_cheek' },
      { en: 'Mouth', read: 'mauth', id: 'Mulut (untuk makan & bicara)', icon: 'body_mouth' },
      { en: 'Hands', read: 'hendz', id: 'Tangan (untuk memegang)', icon: 'body_hands' },
      { en: 'Feet', read: 'fit', id: 'Kaki (untuk berjalan & menendang)', icon: 'body_feet' }
    ],
    game: {
      type: 'body_function_lab',
      title: 'Lab Fungsi Bagian Tubuh!',
      instruction: 'Pilih aktivitas (smell a rose, listen to music, read a book, eat bakso, kick a ball), lalu ketuk bagian tubuh yang tepat!'
    },
    quiz: [
      {
        q: 'Aisyah menggunakan headset untuk mendengarkan musik. Bagian tubuh untuk mendengar adalah...',
        promptIcon: 'body_ears_headset',
        options: [
          { label: 'Ears (Telinga)', icon: 'body_ears_headset', correct: true },
          { label: 'Nose (Hidung)', icon: 'body_nose', correct: false },
          { label: 'Feet (Kaki)', icon: 'body_feet', correct: false }
        ]
      },
      {
        q: '"They use their ... to smell the rose." Bagian tubuh yang tepat melengkapi kalimat ini adalah...',
        promptIcon: 'sense_rose',
        options: [
          { label: 'Chin', icon: 'body_chin_cheek', correct: false },
          { label: 'Nose', icon: 'body_nose', correct: true },
          { label: 'Hair', icon: 'body_hair', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Bagian tubuh manakah yang disebutkan?',
        promptSpeak: 'We use our eyes to see the colorful rainbow.',
        options: [
          { label: 'Eyes (Mata)', icon: 'body_eyes', correct: true },
          { label: 'Hands (Tangan)', icon: 'body_hands', correct: false },
          { label: 'Mouth (Mulut)', icon: 'body_mouth', correct: false }
        ]
      },
      {
        q: 'Bagian wajah yang berarti "dagu dan pipi" dalam Bahasa Inggris adalah...',
        promptIcon: 'body_chin_cheek',
        options: [
          { label: 'Hair and feet', icon: 'body_hair', correct: false },
          { label: 'Hands and eyes', icon: 'body_hands', correct: false },
          { label: 'Chin and cheek', icon: 'body_chin_cheek', correct: true }
        ]
      }
    ]
  },

  {
    id: 7,
    slug: 'how-tall-are-you',
    titleEn: 'How Tall Are You?',
    titleId: 'Kata Sifat Orang, Hewan & Benda',
    badge: '📏',
    color: '#12b886',
    bgSoft: '#e6fcf5',
    goal: 'Anak dapat mengenali ciri-ciri dan menggunakan kata sifat (tall, short, old, young, big, small, fast, slow, new, expensive, cheap) untuk mendeskripsikan orang, hewan, dan benda.',
    dialogue: [
      { speaker: 'Made', avatar: 'kid_made', en: 'Look at the zoo! The giraffe is tall, but the deer is short.', id: 'Lihat kebun binatangnya! Jerapah itu tinggi, tetapi rusa itu pendek.' },
      { speaker: 'Cici', avatar: 'kid_cici', en: 'My shoes are new, while grandpa has an old bicycle. That bag is expensive, but this pencil is cheap!', id: 'Sepatuku baru, sedangkan kakek punya sepeda lama. Tas itu mahal, tetapi pensil ini murah!' }
    ],
    vocab: [
      { en: 'Tall & Short', read: 'tol end syort', id: 'Tinggi & Pendek', icon: 'adj_tall_short' },
      { en: 'Big & Small', read: 'big end smol', id: 'Besar & Kecil', icon: 'adj_big_small' },
      { en: 'Fast & Slow', read: 'fast end slou', id: 'Cepat & Lambat', icon: 'adj_fast_slow' },
      { en: 'Old & Young', read: 'ould end yang', id: 'Tua & Muda', icon: 'adj_old_young' },
      { en: 'New & Old', read: 'nyu end ould', id: 'Baru & Lama', icon: 'adj_new_old' },
      { en: 'Expensive', read: 'iks-pen-siv', id: 'Mahal', icon: 'obj_expensive_bag' },
      { en: 'Cheap', read: 'cip', id: 'Murah', icon: 'obj_cheap_pencil' },
      { en: 'Giraffe & Deer', read: 'ji-raf end dier', id: 'Jerapah (tinggi) & Rusa (pendek)', icon: 'ani_giraffe' }
    ],
    game: {
      type: 'adjective_opposites',
      title: 'Jelajah Lawan Kata Sifat!',
      instruction: 'Ketuk pasangan kata sifat yang berlawanan (Tall–Short, Big–Small, Fast–Slow, Expensive–Cheap, dll.) untuk mendengar contoh kalimatnya!'
    },
    quiz: [
      {
        q: '"The giraffe is tall, but the deer is..." Lawan kata dari tall (tinggi) adalah...',
        promptIcon: 'ani_deer',
        options: [
          { label: 'Short (Pendek)', icon: 'adj_tall_short', correct: true },
          { label: 'Fast (Cepat)', icon: 'adj_fast_slow', correct: false },
          { label: 'Expensive (Mahal)', icon: 'obj_expensive_bag', correct: false }
        ]
      },
      {
        q: 'Kura-kura berjalan sangat lambat. Kata sifat "lambat" dalam Bahasa Inggris adalah...',
        promptIcon: 'ani_turtle',
        options: [
          { label: 'Fast', icon: 'ani_cheetah', correct: false },
          { label: 'Slow', icon: 'ani_turtle', correct: true },
          { label: 'Young', icon: 'adj_old_young', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Kata sifat apakah yang menggambarkan pensil tersebut?',
        promptSpeak: 'The bag is expensive, but the pencil is cheap.',
        options: [
          { label: 'Cheap (Murah)', icon: 'obj_cheap_pencil', correct: true },
          { label: 'Big (Besar)', icon: 'adj_big_small', correct: false },
          { label: 'Old (Tua)', icon: 'adj_old_young', correct: false }
        ]
      },
      {
        q: 'Kakek sudah berumur tua (old), sedangkan adik bayi masih muda. "Muda" dalam Bahasa Inggris adalah...',
        promptIcon: 'adj_old_young',
        options: [
          { label: 'Small', icon: 'adj_big_small', correct: false },
          { label: 'Slow', icon: 'adj_fast_slow', correct: false },
          { label: 'Young', icon: 'adj_old_young', correct: true }
        ]
      }
    ]
  },

  {
    id: 8,
    slug: 'the-giraffe-is-taller-than-the-deer',
    titleEn: 'The Giraffe Is Taller Than the Deer',
    titleId: 'Perbandingan (Comparative Adjectives)',
    badge: '🦒',
    color: '#339af0',
    bgSoft: '#e7f5ff',
    goal: 'Anak dapat menggunakan kata sifat perbandingan (comparative adjectives: taller than, bigger than, smaller than, faster than, slower than) untuk membandingkan orang, hewan, dan benda.',
    dialogue: [
      { speaker: 'Joshua', avatar: 'kid_joshua', en: 'Is the rabbit smaller than the goat? Which animal is bigger?', id: 'Apakah kelinci lebih kecil daripada kambing? Hewan mana yang lebih besar?' },
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: 'Yes, it is! The goat is bigger than the rabbit, and the giraffe is taller than the deer!', id: 'Ya, benar! Kambing lebih besar daripada kelinci, dan jerapah lebih tinggi daripada rusa!' }
    ],
    vocab: [
      { en: 'Taller than', read: 'to-ler dhen', id: 'Lebih tinggi daripada', icon: 'comp_taller' },
      { en: 'Bigger than', read: 'bi-ger dhen', id: 'Lebih besar daripada', icon: 'comp_bigger' },
      { en: 'Smaller than', read: 'smo-ler dhen', id: 'Lebih kecil daripada', icon: 'ani_rabbit' },
      { en: 'Faster than', read: 'fas-ter dhen', id: 'Lebih cepat daripada', icon: 'comp_faster' },
      { en: 'Slower than', read: 'slou-er dhen', id: 'Lebih lambat daripada', icon: 'ani_turtle' },
      { en: 'Goat', read: 'gout', id: 'Kambing', icon: 'ani_goat' },
      { en: 'Rabbit', read: 're-bit', id: 'Kelinci', icon: 'ani_rabbit' },
      { en: 'Horse', read: 'hors', id: 'Kuda', icon: 'ani_horse' }
    ],
    game: {
      type: 'comparative_arena',
      title: 'Arena Adu Perbandingan Hewan!',
      instruction: 'Pilih dua hewan yang dibandingkan untuk melihat dan mendengar kalimat Comparative (-er than) yang benar!'
    },
    quiz: [
      {
        q: 'Perbandingan antara kambing (goat) dan kelinci (rabbit) yang benar adalah...',
        promptIcon: 'ani_goat',
        options: [
          { label: 'The goat is bigger than the rabbit.', icon: 'ani_goat', correct: true },
          { label: 'The goat is smaller than the rabbit.', icon: 'ani_rabbit', correct: false },
          { label: 'The rabbit is taller than the giraffe.', icon: 'ani_giraffe', correct: false }
        ]
      },
      {
        q: '"Is the rabbit smaller than the goat?" Jawaban yang tepat adalah...',
        promptIcon: 'ani_rabbit',
        options: [
          { label: 'No, it is not.', icon: 'ani_goat', correct: false },
          { label: 'Yes, it is.', icon: 'ani_rabbit', correct: true },
          { label: 'Yes, I am.', icon: 'kid_made', correct: false }
        ]
      },
      {
        q: 'Dengarkan kalimatnya! Hewan manakah yang lebih cepat (faster)?',
        promptSpeak: 'The cheetah is faster than the turtle.',
        options: [
          { label: 'Cheetah', icon: 'ani_cheetah', correct: true },
          { label: 'Turtle', icon: 'ani_turtle', correct: false },
          { label: 'Deer', icon: 'ani_deer', correct: false }
        ]
      },
      {
        q: 'Jerapah memiliki leher yang sangat panjang. Maka "The giraffe is ... than the deer."',
        promptIcon: 'ani_giraffe',
        options: [
          { label: 'shorter', icon: 'ani_deer', correct: false },
          { label: 'smaller', icon: 'ani_mouse', correct: false },
          { label: 'taller', icon: 'comp_taller', correct: true }
        ]
      }
    ]
  },

  {
    id: 9,
    slug: 'the-elephant-is-the-biggest',
    titleEn: 'The Elephant Is the Biggest',
    titleId: 'Tingkat Paling (Superlative Adjectives)',
    badge: '🐘',
    color: '#15aabf',
    bgSoft: '#e3fafc',
    goal: 'Anak dapat menggunakan kata sifat superlative (the biggest, the tallest, the shortest, the smallest, the fastest) untuk menyatakan tingkat "paling" pada orang, hewan, dan benda.',
    dialogue: [
      { speaker: 'Cici', avatar: 'kid_cici', en: 'Is the deer the shortest? Which animal is the tallest?', id: 'Apakah rusa yang paling pendek? Hewan manakah yang paling tinggi?' },
      { speaker: 'Made', avatar: 'kid_made', en: 'No, it is not! The cat is smaller than the deer. The giraffe is the tallest, and the elephant is the biggest!', id: 'Bukan! Kucing lebih kecil daripada rusa. Jerapah yang paling tinggi, dan gajah yang paling besar!' }
    ],
    vocab: [
      { en: 'The biggest', read: 'dhe bi-gest', id: 'Yang paling besar (Gajah)', icon: 'ani_elephant' },
      { en: 'The tallest', read: 'dhe to-lest', id: 'Yang paling tinggi (Jerapah)', icon: 'ani_giraffe' },
      { en: 'The smallest', read: 'dhe smo-lest', id: 'Yang paling kecil (Tikus)', icon: 'ani_mouse' },
      { en: 'The fastest', read: 'dhe fas-test', id: 'Yang paling cepat (Cheetah)', icon: 'ani_cheetah' },
      { en: 'The slowest', read: 'dhe slou-est', id: 'Yang paling lambat (Kura-kura)', icon: 'ani_turtle' },
      { en: 'The shortest', read: 'dhe syor-test', id: 'Yang paling pendek', icon: 'ani_cat' },
      { en: 'Champion podium', read: 'cem-pi-en pou-di-em', id: 'Podium juara paling (-est)', icon: 'sup_podium' },
      { en: 'Superlative crown', read: 'su-per-le-tiv kraun', id: 'Mahkota tingkat paling', icon: 'sup_crown' }
    ],
    game: {
      type: 'superlative_podium',
      title: 'Podium Juara Paling (Superlative)!',
      instruction: 'Pilih kategori juara (The Biggest, The Tallest, The Fastest, The Smallest, atau The Slowest), lalu klik hewan juaranya!'
    },
    quiz: [
      {
        q: 'Di antara gajah, kambing, dan kucing, hewan yang paling besar (the biggest) adalah...',
        promptIcon: 'sup_crown',
        options: [
          { label: 'The elephant is the biggest.', icon: 'ani_elephant', correct: true },
          { label: 'The cat is the biggest.', icon: 'ani_cat', correct: false },
          { label: 'The goat is the biggest.', icon: 'ani_goat', correct: false }
        ]
      },
      {
        q: '"Which is the tallest?" Jawaban yang benar dari ketiga hewan ini adalah...',
        promptIcon: 'sup_podium',
        options: [
          { label: 'The deer is the tallest.', icon: 'ani_deer', correct: false },
          { label: 'The giraffe is the tallest.', icon: 'ani_giraffe', correct: true },
          { label: 'The mouse is the tallest.', icon: 'ani_mouse', correct: false }
        ]
      },
      {
        q: 'Dengarkan pertanyaannya! Bagaimana perbandingan kucing dengan jerapah?',
        promptSpeak: 'How is the cat compared to the giraffe? The cat is smaller than the giraffe.',
        options: [
          { label: 'The cat is smaller than the giraffe.', icon: 'ani_cat', correct: true },
          { label: 'The cat is bigger than the giraffe.', icon: 'ani_elephant', correct: false },
          { label: 'The cat is taller than the giraffe.', icon: 'ani_giraffe', correct: false }
        ]
      },
      {
        q: 'Antara gajah, rusa, dan tikus, hewan manakah yang "the smallest" (paling kecil)?',
        promptIcon: 'ani_mouse',
        options: [
          { label: 'The elephant', icon: 'ani_elephant', correct: false },
          { label: 'The deer', icon: 'ani_deer', correct: false },
          { label: 'The mouse', icon: 'ani_mouse', correct: true }
        ]
      }
    ]
  },

  {
    id: 10,
    slug: 'i-like-playing-balap-karung',
    titleEn: 'I Like Playing "Balap Karung"',
    titleId: 'Bulan, Tanggal & Hari Kemerdekaan',
    badge: '📅',
    color: '#e03131',
    bgSoft: '#fff5f5',
    goal: 'Anak dapat menyebutkan nama 12 bulan (January–December), tanggal bertingkat (1st, 2nd, 3rd, 4th, 17th), menjawab pertanyaan dengan "When", serta menceritakan perayaan 17 Agustus dan balap karung.',
    dialogue: [
      { speaker: 'Aisyah', avatar: 'kid_aisyah', en: "What month is this? It's October! When is Indonesia's Independence Day?", id: 'Bulan apa ini? Ini bulan Oktober! Kapan Hari Kemerdekaan Indonesia?' },
      { speaker: 'Ujang', avatar: 'kid_ujang', en: 'Independence Day is on August 17th! I like playing balap karung with my friends.', id: 'Hari Kemerdekaan tanggal 17 Agustus! Aku suka bermain balap karung bersama teman-temanku.' }
    ],
    vocab: [
      { en: '1st (First)', read: 'ferst', id: 'Tanggal 1 (Pertama)', date: ['JAN', '1st'], bg: '#ff6b6b' },
      { en: '2nd (Second)', read: 'se-kend', id: 'Tanggal 2 (Kedua)', date: ['MAY', '2nd'], bg: '#ff922b' },
      { en: '3rd (Third)', read: 'therd', id: 'Tanggal 3 (Ketiga)', date: ['MAR', '3rd'], bg: '#fab005' },
      { en: '4th (Fourth)', read: 'forth', id: 'Tanggal 4 (Keempat)', date: ['APR', '4th'], bg: '#40c057' },
      { en: 'August 17th', read: 'o-gest se-ven-tinth', id: '17 Agustus (Hari Kemerdekaan)', icon: 'cal_august17' },
      { en: 'October', read: 'ok-tou-ber', id: 'Bulan Oktober', icon: 'cal_month' },
      { en: 'Balap karung', read: 'ba-lap ka-rung', id: 'Lomba balap karung', icon: 'game_balap_karung' },
      { en: 'Independence Day', read: 'in-di-pen-dens dei', id: 'Hari Kemerdekaan RI', icon: 'cal_flag' }
    ],
    game: {
      type: 'calendar_festival',
      title: 'Kalender 12 Bulan & Hari Besar Indonesia!',
      instruction: 'Ketuk salah satu dari 12 bulan (January–December) atau tanggal spesial Indonesia untuk mendengar kalimat "When is...?"!'
    },
    quiz: [
      {
        q: 'Hari Kemerdekaan Indonesia dan lomba balap karung dirayakan setiap tanggal...',
        promptIcon: 'game_balap_karung',
        options: [
          { label: 'August 17th', icon: 'cal_august17', correct: true },
          { label: 'May 2nd', date: ['MAY', '2nd'], bg: '#ff922b', correct: false },
          { label: 'October 1st', date: ['OCT', '1st'], bg: '#339af0', correct: false }
        ]
      },
      {
        q: 'Penulisan angka bertingkat (ordinal number) untuk tanggal 1, 2, dan 3 adalah...',
        promptIcon: 'cal_month',
        options: [
          { label: '1th, 2th, 3th', date: ['DAY', '1th'], bg: '#adb5bd', correct: false },
          { label: '1st, 2nd, 3rd', date: ['DAY', '1st'], bg: '#40c057', correct: true },
          { label: '1rd, 2st, 3nd', date: ['DAY', '2st'], bg: '#adb5bd', correct: false }
        ]
      },
      {
        q: 'Dengarkan pertanyaannya! Bulan apakah yang disebutkan?',
        promptSpeak: "What month is this? It's October. After October is November.",
        options: [
          { label: 'October', icon: 'cal_month', correct: true },
          { label: 'January', date: ['JAN', '1st'], bg: '#ff6b6b', correct: false },
          { label: 'August', icon: 'cal_august17', correct: false }
        ]
      },
      {
        q: 'Hari Pendidikan Nasional jatuh pada tanggal 2 Mei. Dalam Bahasa Inggris disebut...',
        promptIcon: 'cal_flag',
        options: [
          { label: 'May 1st', date: ['MAY', '1st'], bg: '#ff6b6b', correct: false },
          { label: 'May 4th', date: ['MAY', '4th'], bg: '#339af0', correct: false },
          { label: 'May 2nd', date: ['MAY', '2nd'], bg: '#ff922b', correct: true }
        ]
      }
    ]
  }
];
