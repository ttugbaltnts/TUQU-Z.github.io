
// ==================== TUQUIZ UYGULAMA KODU ====================

// Uygulama durum nesnesi
const AppState = {
    currentUser: null,
    selectedCategory: null,
    selectedDifficulty: 'medium',
    quizQuestions: [],
    currentQuestionIndex: 0,
    score: 0,
    timer: null,
    timeLeft: 60,
    userAnswers: []
};

// ==================== SORULAR VERİTABANI ====================
const questionsDatabase = {
    'network': {
        'easy': [
            {
                question: "Ağ güvenliğinde 'Firewall' nedir?",
                answers: {
                    a: "Bir donanım veya yazılım tabanlı güvenlik sistemi",
                    b: "Bir virüs türü",
                    c: "Bir şifreleme algoritması",
                    d: "Bir ağ protokolü"
                },
                correctAnswer: 'a',
                points: 10
            },

{
                question: "Aşağıdakilerden hangisi, yetkisiz erişimi engellemek için ağa giren ve çıkan trafiği denetleyen yazılım veya donanım tabanlı bir güvenlik sistemidir?",
                answers: {
                    a: "Antivirüs Yazılımı",
                    b: "Güvenlik Duvarı (Firewall)",
                    c: "IDS (Saldırı Tespit Sistemi)",
                    d: "VPN (Sanal Özel Ağ)"
                },
                correctAnswer: 'b',
                points: 10
            },

      {
                question: "Bir ağdaki kullanıcıların kimliklerini doğrulamak, yetkilendirmek ve hesaplarını merkezi olarak yönetmek için en yaygın kullanılan protokol aşağıdakilerden hangisidir?",
                answers: {
                    a: "HTTPS",
                    b: "LDAP (Lightweight Directory Access Protocol)",
                    c: "SSH",
                    d: "TCP/IP"
                },
                correctAnswer: 'b',
                points: 10
            },



                 {
                question: "Sızma testi yapan, etik kurallar çerçevesinde sistem açıklarını bulan güvenlik uzmanına ne denir?",
                answers: {
                    a: "Script Kiddie",
                    b: "Black Hat Hacker",
                    c: "White Hat Hacker",
                    d: "Grey Hat Hacker"
                },
                correctAnswer: 'c',
                points: 10
            },
            
            

                  {
                question: "Kullanıcıyı gerçek bir site gibi görünen sahte bir siteye yönlendirip kimlik bilgilerini çalmaya ne denir?",
                answers: {
                    a: "Spam",
                    b: "Phishing",
                    c: "Virüs",
                    d: "Keylogger"
                },
                correctAnswer: 'b',
                points: 10
            },


            {
                question: "Hangi port numarası HTTPS trafiği için kullanılır?",
                answers: {
                    a: "80",
                    b: "21",
                    c: "443",
                    d: "25"
                },
                correctAnswer: 'c',
                points: 10
            }
        ],
        'medium': [
            {
                question: "'IDS' ve 'IPS' arasındaki temel fark nedir?",
                answers: {
                    a: "IDS sadece tespit eder, IPS tespit edip engeller",
                    b: "IPS sadece tespit eder, IDS tespit edip engeller",
                    c: "Her ikisi de aynı işlevi görür",
                    d: "IDS donanım, IPS yazılım tabanlıdır"
                },
                correctAnswer: 'a',
                points: 20
            },


{
    question: "Hangi tip saldırı, geçerli bir oturumu ele geçirerek kullanıcı kimliğine bürünmeyi hedefler?",
    answers: {
        a: "Cross-Site Scripting (XSS)",
        b: "Session Hijacking (Oturum Ele Geçirme)",
        c: "DNS Spoofing",
        d: "Port Scanning"
    },
    correctAnswer: 'b',
    points: 20
},


{
    question: "'Zero Trust' (Sıfır Güven) güvenlik modelinin temel prensibi nedir?",
    answers: {
        a: "İç ağdaki tüm trafiğin varsayılan olarak güvenilir olduğunu kabul etmek",
        b: "Hiçbir kullanıcıya veya cihaza, konumundan bağımsız olarak varsayılan güven duymamak",
        c: "Sadece şifrelemenin yeterli olduğuna güvenmek",
        d: "Tüm cihazların fiziksel olarak güvenli bir yerde olmasını sağlamak"
    },
    correctAnswer: 'b',
    points: 25
},


{
    question: "Bir SSL/TLS sertifikasının geçerliliğini ve güvenilirliğini doğrulayan kuruluşa ne denir?",
    answers: {
        a: "Registration Authority (RA)",
        b: "Certificate Authority (CA)",
        c: "Domain Registrar",
        d: "Trusted Third Party (TTP)"
    },
    correctAnswer: 'b',
    points: 20
},

{
    question: "OSI modelinin hangi katmanında VPN'ler ve şifreleme (ör. IPsec) genellikle çalışır?",
    answers: {
        a: "Uygulama Katmanı (7)",
        b: "Taşıma Katmanı (4)",
        c: "Ağ Katmanı (3)",
        d: "Fiziksel Katman (1)"
    },
    correctAnswer: 'c',
    points: 25
},


{
    question: "'Salting' terimi, ağ güvenliğinde genellikle neyi ifade eder?",
    answers: {
        a: "Bir paketin içeriğini bozmak",
        b: "Parola hash'ine eklenen rastgele veri",
        c: "Bir ağ kanalının güvenliğini test etmek",
        d: "Güvenlik duvarı kurallarını basitleştirmek"
    },
    correctAnswer: 'b',
    points: 20
},

{
    question: "Hangi protokol, bir IP adresinin fiziksel (MAC) adrese çevrilmesini sağlar ve ARP Spoofing saldırılarının hedefidir?",
    answers: {
        a: "DNS (Domain Name System)",
        b: "DHCP (Dynamic Host Configuration Protocol)",
        c: "ARP (Address Resolution Protocol)",
        d: "ICMP (Internet Control Message Protocol)"
    },
    correctAnswer: 'c',
    points: 20
},



            
            {
                question: "'Man-in-the-Middle' saldırısı nasıl çalışır?",
                answers: {
                    a: "İki taraf arasındaki iletişimi gizlice dinleyip değiştirerek",
                    b: "Şifreleri kırarak",
                    c: "Sistemlere sızarak",
                    d: "Ağı tamamen kapatarak"
                },
                correctAnswer: 'a',
                points: 20
            }
        ],
        'hard': [
            {
                question: "'BGP hijacking' saldırısı nasıl gerçekleştirilir?",
                answers: {
                    a: "Yanlış BGP rotaları yayınlayarak",
                    b: "DNS sunucularını ele geçirerek",
                    c: "Şifreleme anahtarlarını çalarak",
                    d: "Fiziksel ağ erişimi sağlayarak"
                },
                correctAnswer: 'a',
                points: 30
            },


{
    question: "Bir kurum içindeki hassas ağı, dış dünyadan veya daha az güvenli iç ağlardan ayıran ve genellikle çift güvenlik duvarı ile korunan bölgeye ne ad verilir?",
    answers: {
        a: "Extranet",
        b: "DMZ (Demilitarized Zone)",
        c: "VLAN",
        d: "Subnet"
    },
    correctAnswer: 'b',
    points: 20
},

{
    question: "Diffie-Hellman anahtar değişim protokolü, aşağıdaki saldırı türlerinden hangisine karşı doğası gereği koruma SAĞLAMAZ?",
    answers: {
        a: "Trafiğin pasif dinlenmesi (Eavesdropping)",
        b: "Ortadaki adam saldırısı (Man-in-the-Middle)",
        c: "Kuantum bilgisayarların kullanıldığı gelecekteki saldırılar",
        d: "Ayrık logaritma problemini çözen matematiksel bir atak"
    },
    correctAnswer: 'b',
    points: 30
},


{
    question: "TLS 1.3'ün TLS 1.2'ye göre getirdiği temel güvenlik iyileştirmelerinden biri aşağıdakilerden hangisidir?",
    answers: {
        a: "RC4 şifrelemesinin zorunlu kılınması",
        b: "Daha fazla şifre paketi (cipher suite) seçeneği sunması",
        c: "Şifreli el sıkışma (Encrypted Handshake) ve eski, güvensiz şifre paketlerinin kaldırılması",
        d: "RSA anahtar değişiminin varsayılan olarak kullanılması"
    },
    correctAnswer: 'c',
    points: 30
},


{
    question: "Bir saldırganın, hedef sistemdeki bir yığın taşması (heap overflow) açığından yararlanarak, işletim sisteminin çekirdek seviyesinde (ring 0) kod çalıştırmasına ne ad verilir?",
    answers: {
        a: "Cross-Site Scripting (XSS)",
        b: "SQL Injection",
        c: "Kernel Exploit",
        d: "DNS Amplification"
    },
    correctAnswer: 'c',
    points: 35
},


{
    question: "'Forward Secrecy' (İleriye Dönük Gizlilik) özelliği, bir şifreleme sisteminin hangi saldırı senaryosuna karşı direncini ifade eder?",
    answers: {
        a: "Gelecekteki kuantum hesaplama saldırılarına",
        b: "Uzun vadeli özel anahtarın ele geçirilmesi durumunda, geçmişteki iletişim oturumlarının da deşifre edilebilmesine",
        c: "Replay (Tekrar) saldırılarına",
        d: "Kaba kuvvet (brute force) saldırılarına"
    },
    correctAnswer: 'b',
    points: 35
},


{
    question: "Honeypot ve Honeynet arasındaki temel fark nedir?",
    answers: {
        a: "Honeypot fiziksel, Honeynet sanal bir tuzaktır.",
        b: "Honeypot tek bir hizmet/sistem iken, Honeynet birbirine bağlı birden fazla tuzak sistemden oluşan bir ağdır.",
        c: "Honeypot sadece araştırmacılar, Honeynet ise askeri kurumlar içindir.",
        d: "Honeynet daha az etkileşimli, Honeypot daha fazla etkileşimlidir."
    },
    correctAnswer: 'b',
    points: 25
},



            {
                question: "'SD-WAN' güvenliğinde 'ZTNA' ne anlama gelir?",
                answers: {
                    a: "Sıfır Güven Ağ Erişimi",
                    b: "Zaman Tabanlı Ağ Kimlik Doğrulama",
                    c: "Bölgesel Ağ Tehdit Analizi",
                    d: "Zorunlu Trafik Şifreleme Protokolü"
                },
                correctAnswer: 'a',
                points: 30
            }
        ]
    },
    'cryptography': {
        'easy': [
            {
                question: "'AES' şifreleme algoritması hangi uzunluktaki anahtarları kullanır?",
                answers: {
                    a: "128, 192 veya 256 bit",
                    b: "64 veya 128 bit",
                    c: "256 veya 512 bit",
                    d: "Sadece 128 bit"
                },
                correctAnswer: 'a',
                points: 10
            },

          

             {
                question: "Simetrik şifrelemede ne kullanılır?",
                answers: {
                    a: "Aynı anahtar hem şifreleme hem de şifre çözme için",
                    b: "Farklı anahtarlar şifreleme ve şifre çözme için",
                    c: "Anahtar kullanılmaz",
                    d: "Sadece dijital imzalar için anahtar"
                },
                correctAnswer: 'a',
                points: 10
            },

             {
                question: "'RSA' algoritması hangi tür şifreleme kullanır?",
                answers: {
                    a: "Asimetrik (Açık anahtar) şifreleme",
                    b: "Simetrik şifreleme",
                    c: "Karma (Hash) fonksiyonu",
                    d: "Steganografi"
                },
                correctAnswer: 'a',
                points: 10
            },


             {
                question: "SHA-256 ne tür bir fonksiyondur?",
                answers: {
                    a: "Karma (Hash) fonksiyonu",
                    b: "Simetrik şifreleme algoritması",
                    c: "Asimetrik şifreleme algoritması",
                    d: "Anahtar değişim protokolü"
                },
                correctAnswer: 'a',
                points: 10
            },

          
            

            
            {
                question: "'Symmetric encryption' ne demektir?",
                answers: {
                    a: "Aynı anahtar şifreleme ve şifre çözme için kullanılır",
                    b: "Farklı anahtarlar şifreleme ve şifre çözme için kullanılır",
                    c: "Anahtar kullanılmaz",
                    d: "Sadece dijital imzalar için kullanılır"
                },
                correctAnswer: 'a',
                points: 10
            }
        ],
        'medium': [
            {
                question: "'Diffie-Hellman' anahtar değişim protokolü ne sağlar?",
                answers: {
                    a: "Güvenli bir kanal üzerinden paylaşılan gizli anahtar oluşturma",
                    b: "Veri şifreleme",
                    c: "Kullanıcı kimlik doğrulama",
                    d: "Dijital imza oluşturma"
                },
                correctAnswer: 'a',
                points: 20
            },


             {
                question: "Kuantum kriptografisi neden önemlidir?",
                answers: {
                    a: "Kuantum bilgisayarların mevcut şifrelemeyi kırabileceği için",
                    b: "Daha hızlı şifreleme sağlar",
                    c: "Daha küçük anahtarlar kullanır",
                    d: "Sadece araştırma amaçlıdır"
                },
                correctAnswer: 'a',
                points: 20
            },

             {
                question: "Dijital imza ne sağlar?",
                answers: {
                    a: "Kimlik doğrulama, bütünlük ve inkâr edememe",
                    b: "Sadece şifreleme",
                    c: "Sadece sıkıştırma",
                    d: "Sadece hız artırma"
                },
                correctAnswer: 'a',
                points: 20
            },


             {
                question: "'Salting' terimi kriptografide ne anlama gelir?",
                answers: {
                    a: "Parola hash'ine eklenen rastgele veri",
                    b: "Şifreleme anahtarını uzatma",
                    c: "Veri sıkıştırma yöntemi",
                    d: "Ağ trafiğini şifreleme"
                },
                correctAnswer: 'a',
                points: 20
            },


            


            {
                question: "'Quantum cryptography' neden önemlidir?",
                answers: {
                    a: "Kuantum bilgisayarlara karşı güvenliği sağlar",
                    b: "Daha hızlı şifreleme sağlar",
                    c: "Daha küçük anahtarlar kullanır",
                    d: "Sadece araştırma amaçlıdır"
                },
                correctAnswer: 'a',
                points: 20
            }
        ],
        'hard': [
            {
                question: "'Post-quantum cryptography' ne hedefler?",
                answers: {
                    a: "Kuantum bilgisayar saldırılarına dayanıklı algoritmalar",
                    b: "Kuantum bilgisayarlarda kullanılacak algoritmalar",
                    c: "Daha hızlı şifreleme algoritmaları",
                    d: "Kuantum fizik prensiplerine dayalı şifreleme"
                },
                correctAnswer: 'a',
                points: 30
            },

 {
                question: "Elliptic Curve Cryptography (ECC) RSA'ya göre avantajı nedir?",
                answers: {
                    a: "Daha kısa anahtar uzunluklarıyla aynı güvenlik seviyesi",
                    b: "Daha hızlı şifre çözme",
                    c: "Daha basit uygulama",
                    d: "Daha eski ve test edilmiş olması"
                },
                correctAnswer: 'a',
                points: 30
            },

             {
                question: "Sıfır-bilgi ispatı (Zero-Knowledge Proof) nedir?",
                answers: {
                    a: "Bir şeyi bilmeden onun doğru olduğunu kanıtlama",
                    b: "Şifreleme anahtarını paylaşmadan şifre çözme",
                    c: "Anahtarsız şifreleme yöntemi",
                    d: "Kuantum şifreleme tekniği"
                },
                correctAnswer: 'a',
                points: 30
            },





            {
                question: "'Homomorphic encryption' ne sağlar?",
                answers: {
                    a: "Şifrelenmiş veri üzerinde işlem yapma",
                    b: "Daha hızlı şifre çözme",
                    c: "Anahtarsız şifreleme",
                    d: "Görsel veri şifreleme"
                },
                correctAnswer: 'a',
                points: 30
            }
        ]
    },
    'ethical-hacking': {
        'easy': [
            {
                question: "'White hat hacker' kimdir?",
                answers: {
                    a: "Etik hackerlık yapan, sistemleri güvenlik açıkları için test eden kişi",
                    b: "Kötü niyetli hacker",
                    c: "Sadece web sitelerini hackleyen kişi",
                    d: "Sadece devlet için çalışan hacker"
                },
                correctAnswer: 'a',
                points: 10
            },


  {
                question: "Hangi belge, penetrasyon testi öncesi yasal sınırları belirler?",
                answers: {
                    a: "İzin Belgesi (Scope of Work)",
                    b: "Sözleşme",
                    c: "Fatura",
                    d: "Rapor"
                },
                correctAnswer: 'a',
                points: 10
            },

            {
                question: "'Bug Bounty' programları nedir?",
                answers: {
                    a: "Güvenlik açığı bulanlara ödül veren programlar",
                    b: "Hackerları yakalama programları",
                    c: "Virüs temizleme programları",
                    d: "Antivirüs yazılımları"
                },
                correctAnswer: 'a',
                points: 10
            },
            















            {
                question: "Penetrasyon testinin amacı nedir?",
                answers: {
                    a: "Sistemdeki güvenlik açıklarını tespit etmek",
                    b: "Sistemi tamamen çökertmek",
                    c: "Verileri çalmak",
                    d: "Kullanıcı hesaplarını ele geçirmek"
                },
                correctAnswer: 'a',
                points: 10
            }
        ],
        'medium': [
            {
                question: "'OWASP Top 10' nedir?",
                answers: {
                    a: "Web uygulama güvenliği için en kritik 10 risk",
                    b: "En iyi 10 hacker aracı",
                    c: "En yaygın 10 işletim sistemi",
                    d: "En güvenli 10 şifreleme algoritması"
                },
                correctAnswer: 'a',
                points: 20
            },

{
                question: "'OWASP Top 10' nedir?",
                answers: {
                    a: "Web uygulama güvenliği için en kritik 10 risk",
                    b: "En iyi 10 hacker aracı",
                    c: "En yaygın 10 işletim sistemi",
                    d: "En güvenli 10 şifreleme algoritması"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "'SQL Injection' saldırısı nasıl çalışır?",
                answers: {
                    a: "SQL sorgularına zararlı kod ekleyerek",
                    b: "Şifreleri kırarak",
                    c: "Ağ trafiğini dinleyerek",
                    d: "Fiziksel erişim sağlayarak"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "'Cross-Site Scripting (XSS)' nedir?",
                answers: {
                    a: "Web sayfalarına zararlı script enjekte etme",
                    b: "Siteler arası veri çalma",
                    c: "Web sunucusunu çökertme",
                    d: "DNS kayıtlarını değiştirme"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "'Nmap' aracı ne için kullanılır?",
                answers: {
                    a: "Ağ keşfi ve güvenlik taraması",
                    b: "Şifre kırma",
                    c: "Veri şifreleme",
                    d: "Log analizi"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "Metasploit Framework nedir?",
                answers: {
                    a: "Penetrasyon testi ve güvenlik araştırması aracı",
                    b: "Antivirüs yazılımı",
                    c: "Veri kurtarma aracı",
                    d: "Ağ izleme yazılımı"
                },
                correctAnswer: 'a',
                points: 20
            },

 
            {
                question: "'SQL Injection' saldırısı nasıl çalışır?",
                answers: {
                    a: "SQL sorgularına zararlı kod ekleyerek",
                    b: "Şifreleri kırarak",
                    c: "Ağ trafiğini dinleyerek",
                    d: "Fiziksel erişim sağlayarak"
                },
                correctAnswer: 'a',
                points: 20
            }
        ],

        
        'hard': [
            {
                question: "'Advanced Persistent Threat (APT)' nedir?",
                answers: {
                    a: "Uzun süreli, hedefli ve gelişmiş siber saldırı",
                    b: "Basit virüs saldırısı",
                    c: "Rastgele web saldırısı",
                    d: "Sosyal medya hackleme"
                },
                correctAnswer: 'a',
                points: 30
            },
            {
                question: "Buffer Overflow saldırısı nasıl çalışır?",
                answers: {
                    a: "Bellek alanını aşarak zararlı kod çalıştırma",
                    b: "Ağ bant genişliğini doldurma",
                    c: "Veritabanını aşırı yükleme",
                    d: "CPU kaynaklarını tüketme"
                },
                correctAnswer: 'a',
                points: 30
            },
                        {
                question: "Red Team - Blue Team kavramları neyi ifade eder?",
                answers: {
                    a: "Saldırı ekibi ve savunma ekibi",
                    b: "İç denetim ve dış denetim",
                    c: "Yazılım ve donanım ekipleri",
                    d: "Yönetim ve teknik ekip"
                },
                correctAnswer: 'a',
                points: 30
            },

            {
                question: "'Zero-day exploit' ne anlama gelir?",
                answers: {
                    a: "Henüz yaması yayınlanmamış güvenlik açığından yararlanma",
                    b: "Sıfır bilgiyle yapılan saldırı",
                    c: "İlk kez denenen saldırı yöntemi",
                    d: "Başarısız saldırı girişimi"
                },
                correctAnswer: 'a',
                points: 30
            }
        ]
    },
        'web-security': {
        'easy': [
            {
                question: "'HTTPS' ne sağlar?",
                answers: {
                    a: "Güvenli web iletişimi",
                    b: "Daha hızlı web sayfası yükleme",
                    c: "Daha iyi SEO",
                    d: "Daha güzel tasarım"
                },
                correctAnswer: 'a',
                points: 10
            },
            {
                question: "'Cookie' nedir?",
                answers: {
                    a: "Web sitesinin tarayıcıda sakladığı küçük veri parçası",
                    b: "Bir tür virüs",
                    c: "Şifreleme algoritması",
                    d: "Ağ protokolü"
                },
                correctAnswer: 'a',
                points: 10
            },
            {
                question: "CSRF (Cross-Site Request Forgery) saldırısı nedir?",
                answers: {
                    a: "Kullanıcının oturumu kullanılarak yetkisiz işlem yapılması",
                    b: "Web sitesinin çalınması",
                    c: "Veritabanının silinmesi",
                    d: "Şifrelerin çalınması"
                },
                correctAnswer: 'a',
                points: 10
            },
            {
                question: "SSL/TLS sertifikası ne işe yarar?",
                answers: {
                    a: "Web sitesi kimliğini doğrular ve iletişimi şifreler",
                    b: "Web sitesini hızlandırır",
                    c: "Web sitesi tasarımını iyileştirir",
                    d: "SEO puanını artırır"
                },
                correctAnswer: 'a',
                points: 10
            },
            {
                question: "HTTP Strict Transport Security (HSTS) nedir?",
                answers: {
                    a: "Tarayıcıyı her zaman HTTPS kullanmaya zorlayan güvenlik politikası",
                    b: "HTTP bağlantılarını engelleyen güvenlik duvarı",
                    c: "Web sunucusu hızlandırma teknolojisi",
                    d: "Tarayıcı önbellek yönetimi"
                },
                correctAnswer: 'a',
                points: 10
            }
        ],
        'medium': [
            {
                question: "'Content Security Policy (CSP)' ne için kullanılır?",
                answers: {
                    a: "XSS saldırılarını önlemek",
                    b: "Web sayfalarını hızlandırmak",
                    c: "SEO'yu iyileştirmek",
                    d: "Tasarımı güzelleştirmek"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "'Same-origin policy' nedir?",
                answers: {
                    a: "Farklı kaynaklardan gelen scriptlerin erişimini kısıtlar",
                    b: "Aynı şifreyi kullanma politikası",
                    c: "Benzer tasarım politikası",
                    d: "Aynı sunucuyu kullanma politikası"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "Clickjacking saldırısı nasıl çalışır?",
                answers: {
                    a: "Görünmez katmanlarla kullanıcıyı yanıltarak tıklatma",
                    b: "Tıklama hızını ölçerek şifre kırma",
                    c: "Mouse hareketlerini izleme",
                    d: "Tıklama seslerini kaydetme"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "'Subresource Integrity (SRI)' nedir?",
                answers: {
                    a: "Harici kaynakların bütünlüğünü doğrulamak",
                    b: "Alt kaynakları sıkıştırmak",
                    c: "Kaynakları şifrelemek",
                    d: "Kaynakları yedeklemek"
                },
                correctAnswer: 'a',
                points: 20
            },
            {
                question: "CORS (Cross-Origin Resource Sharing) nedir?",
                answers: {
                    a: "Farklı kaynaklar arası kaynak paylaşımı mekanizması",
                    b: "Çapraz kaynak saldırısı",
                    c: "Kaynak şifreleme standardı",
                    d: "Kaynak izleme sistemi"
                },
                correctAnswer: 'a',
                points: 20
            }
        ],
        'hard': [
            {
                question: "'JSON Web Token (JWT)' güvenliği nasıl sağlanır?",
                answers: {
                    a: "İmzalama ve şifreleme ile",
                    b: "Sadece şifreleme ile",
                    c: "Sadece imzalama ile",
                    d: "Hiçbiri"
                },
                correctAnswer: 'a',
                points: 30
            },
            {
                question: "'OAuth 2.0' ne sağlar?",
                answers: {
                    a: "Güvenli yetkilendirme framework'ü",
                    b: "Veri şifreleme standardı",
                    c: "Kimlik doğrulama protokolü",
                    d: "Ağ güvenlik protokolü"
                },
                correctAnswer: 'a',
                points: 30
            },
            {
                question: "HTTP/2'nin güvenlik açısından önemi nedir?",
                answers: {
                    a: "Header sıkıştırması ve binary protokol",
                    b: "Daha hızlı veri transferi",
                    c: "Daha az bellek kullanımı",
                    d: "Daha iyi SEO"
                },
                correctAnswer: 'a',
                points: 30
            },
            {
                question: "SSRF (Server-Side Request Forgery) saldırısı nedir?",
                answers: {
                    a: "Sunucunun iç kaynaklarına erişim sağlama",
                    b: "Sunucuyu kapatma",
                    c: "Sunucu kaynaklarını tüketme",
                    d: "Sunucu loglarını silme"
                },
                correctAnswer: 'a',
                points: 30
            },
            {
                question: "Web Application Firewall (WAF) ne yapar?",
                answers: {
                    a: "Web uygulaması trafiğini analiz eder ve filtreler",
                    b: "Web sunucusunu hızlandırır",
                    c: "Web tasarımını optimize eder",
                    d: "Web sayfalarını önbelleğe alır"
                },
                correctAnswer: 'a',
                points: 30
            }
        ]
    }
};






















// ==================== KULLANICI YÖNETİMİ ====================

function registerUser(username, email) {
    const users = JSON.parse(localStorage.getItem('tuquiz_users')) || [];
    
    // Kullanıcı adı kontrolü
    if (users.some(user => user.username === username)) {
        alert('Bu kullanıcı adı zaten alınmış!');
        return false;
    }
    
    // Yeni kullanıcı oluştur
    const newUser = {
        id: Date.now(),
        username: username,
        email: email,
        registrationDate: new Date().toISOString(),
        totalScore: 0,
        quizzesTaken: 0,
        categories: {}
    };
    
    users.push(newUser);
    localStorage.setItem('tuquiz_users', JSON.stringify(users));
    
    // Kullanıcıyı oturum açık olarak işaretle
    localStorage.setItem('tuquiz_current_user', username);
    AppState.currentUser = username;
    
    return true;
}

function loginUser(username) {
    const users = JSON.parse(localStorage.getItem('tuquiz_users')) || [];
    const user = users.find(user => user.username === username);
    
    if (user) {
        localStorage.setItem('tuquiz_current_user', username);
        AppState.currentUser = username;
        return true;
    }
    
    return false;
}

function getCurrentUser() {
    return localStorage.getItem('tuquiz_current_user');
}

function logoutUser() {
    localStorage.removeItem('tuquiz_current_user');
    AppState.currentUser = null;
}

function updateUserScore(score, category, difficulty) {
    const users = JSON.parse(localStorage.getItem('tuquiz_users')) || [];
    const currentUser = getCurrentUser();
    
    if (!currentUser) return;
    
    const userIndex = users.findIndex(user => user.username === currentUser);
    if (userIndex === -1) return;
    
    // Toplam skoru güncelle
    users[userIndex].totalScore += score;
    users[userIndex].quizzesTaken += 1;
    
    // Kategori skorunu güncelle
    if (!users[userIndex].categories[category]) {
        users[userIndex].categories[category] = {};
    }
    
    if (!users[userIndex].categories[category][difficulty]) {
        users[userIndex].categories[category][difficulty] = {
            bestScore: score,
            lastScore: score,
            attempts: 1
        };
    } else {
        users[userIndex].categories[category][difficulty].lastScore = score;
        users[userIndex].categories[category][difficulty].attempts += 1;
        
        if (score > users[userIndex].categories[category][difficulty].bestScore) {
            users[userIndex].categories[category][difficulty].bestScore = score;
        }
    }
    
    localStorage.setItem('tuquiz_users', JSON.stringify(users));
}

function getLeaderboard() {
    const users = JSON.parse(localStorage.getItem('tuquiz_users')) || [];
    
    // Kullanıcıları toplam puanlarına göre sırala
    const leaderboard = users
        .map(user => ({
            username: user.username,
            score: user.totalScore || 0,
            quizzes: user.quizzesTaken || 0
        }))
        .sort((a, b) => b.score - a.score);
    
    // Sıralamayı ekle
    leaderboard.forEach((item, index) => {
        item.rank = index + 1;
    });
    
    return leaderboard;
}

// ==================== QUIZ İŞLEMLERİ ====================

function startQuiz(category, difficulty) {
    console.log('Quiz başlatılıyor:', category, difficulty);
    
    // Soruları kontrol et
    if (!questionsDatabase[category] || !questionsDatabase[category][difficulty]) {
        alert('Bu kategori ve zorluk seviyesi için soru bulunamadı!');
        return;
    }
    
    // Soruları karıştır
    const questions = [...questionsDatabase[category][difficulty]];
    AppState.quizQuestions = shuffleArray(questions);
    AppState.currentQuestionIndex = 0;
    AppState.score = 0;
    AppState.selectedCategory = category;
    AppState.selectedDifficulty = difficulty;
    AppState.userAnswers = [];
    
    console.log('Toplam soru:', AppState.quizQuestions.length);
    
    // Quiz verilerini localStorage'a kaydet
    localStorage.setItem('tuquiz_current_quiz', JSON.stringify({
        quizQuestions: AppState.quizQuestions,
        selectedCategory: AppState.selectedCategory,
        selectedDifficulty: AppState.selectedDifficulty,
        currentUser: AppState.currentUser
    }));
    
    // Quiz sayfasına yönlendir
    window.location.href = 'quiz.html';
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function getCurrentQuestion() {
    return AppState.quizQuestions[AppState.currentQuestionIndex];
}

function checkAnswer(answer) {
    const question = getCurrentQuestion();
    const isCorrect = answer === question.correctAnswer;
    
    // Kullanıcı cevabını kaydet
    AppState.userAnswers.push({
        question: question.question,
        userAnswer: answer,
        correctAnswer: question.correctAnswer,
        isCorrect: isCorrect
    });
    
    if (isCorrect) {
        AppState.score += question.points;
    }
    
    return isCorrect;
}

function nextQuestion() {
    if (AppState.currentQuestionIndex < AppState.quizQuestions.length - 1) {
        AppState.currentQuestionIndex++;
        return true;
    }
    return false;
}

function finishQuiz() {
    // Kullanıcı skorunu güncelle
    updateUserScore(AppState.score, AppState.selectedCategory, AppState.selectedDifficulty);
    
    // Sonuçları localStorage'a kaydet
    const quizResult = {
        user: AppState.currentUser,
        category: AppState.selectedCategory,
        difficulty: AppState.selectedDifficulty,
        score: AppState.score,
        totalQuestions: AppState.quizQuestions.length,
        correctAnswers: AppState.userAnswers.filter(answer => answer.isCorrect).length,
        date: new Date().toISOString(),
        answers: AppState.userAnswers
    };
    
    localStorage.setItem('tuquiz_last_result', JSON.stringify(quizResult));
    localStorage.removeItem('tuquiz_current_quiz'); // Geçerli quiz verisini temizle
    
    // Sonuçlar sayfasına yönlendir
    window.location.href = 'results.html';
}

// ==================== SAYFA İŞLEMLERİ ====================

// Sıralama animasyonu için fonksiyon
function animateRankChange(oldRank, newRank) {
    const rankElement = document.getElementById('result-rank');
    const yourRankElement = document.getElementById('your-rank');
    
    if (rankElement && oldRank !== newRank) {
        rankElement.style.transform = 'scale(1.2)';
        rankElement.style.color = newRank < oldRank ? '#64ffda' : '#ff5555';
        
        setTimeout(() => {
            rankElement.style.transform = 'scale(1)';
            rankElement.style.color = '';
        }, 500);
    }
}

// Skor çemberini güncelle
function updateScoreCircle(percentage) {
    const scoreCircle = document.querySelector('.score-circle');
    if (scoreCircle) {
        // Konik gradient'i güncelle
        scoreCircle.style.background = `conic-gradient(#64ffda 0% ${percentage}%, #233554 ${percentage}% 100%)`;
        
        // Skor çemberine animasyon ekle
        scoreCircle.style.animation = 'pulse 2s infinite';
        
        // Yüzde değerini de animasyonla güncelle
        const percentageElement = document.getElementById('result-percentage');
        if (percentageElement) {
            percentageElement.style.transform = 'scale(1.2)';
            setTimeout(() => {
                percentageElement.style.transform = 'scale(1)';
            }, 300);
        }
    }
}

// Paylaşım butonlarını ayarla
function setupShareButtons(quizResult, percentage) {
    const shareText = `TuQuiz'te ${quizResult.score} puan aldım! ${quizResult.correctAnswers}/${quizResult.totalQuestions} doğru cevapla %${percentage} başarı oranına ulaştım. Sen de dene!`;
    const shareUrl = window.location.href;
    
    // Twitter
    const twitterBtn = document.querySelector('.share-btn.twitter');
    if (twitterBtn) {
        twitterBtn.addEventListener('click', function() {
            const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
            window.open(twitterUrl, '_blank');
        });
    }
    
    // Facebook
    const facebookBtn = document.querySelector('.share-btn.facebook');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', function() {
            const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
            window.open(facebookUrl, '_blank');
        });
    }
    
    // WhatsApp
    const whatsappBtn = document.querySelector('.share-btn.whatsapp');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
            window.open(whatsappUrl, '_blank');
        });
    }
}

// Sayfa yüklendiğinde çalışacak ana fonksiyon
document.addEventListener('DOMContentLoaded', function() {
    // Mevcut kullanıcıyı yükle
    AppState.currentUser = getCurrentUser();
    
    // Hangi sayfada olduğumuzu kontrol et
    const path = window.location.pathname;
    
    if (path.includes('index.html') || path === '/') {
        initHomePage();
    } else if (path.includes('register.html')) {
        initRegisterPage();
    } else if (path.includes('categories.html')) {
        initCategoriesPage();
    } else if (path.includes('quiz.html')) {
        initQuizPage();
    } else if (path.includes('results.html')) {
        initResultsPage();
    }
});

function initHomePage() {
    console.log('Ana sayfa yüklendi');
    
    const startBtn = document.getElementById('start-btn');
    const registerLink = document.getElementById('register-link');
    const loginLink = document.getElementById('login-link');
    const loginModal = document.getElementById('login-modal');
    const closeModal = document.querySelector('.close-modal');
    const loginForm = document.getElementById('login-form');
    const registerFromLogin = document.getElementById('register-from-login');
    
    // Kullanıcı giriş yapmışsa navigasyonu güncelle
    if (AppState.currentUser) {
        if (loginLink) {
            loginLink.textContent = `Hoş geldin, ${AppState.currentUser}`;
            loginLink.style.pointerEvents = 'none';
        }
        if (registerLink) {
            registerLink.textContent = 'Çıkış Yap';
            registerLink.href = '#';
            registerLink.addEventListener('click', function(e) {
                e.preventDefault();
                logoutUser();
                window.location.reload();
            });
        }
    }
    
    // Hemen Başla butonu
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            if (AppState.currentUser) {
                window.location.href = 'categories.html';
            } else {
                alert('Lütfen önce giriş yapın veya kayıt olun!');
                if (loginModal) {
                    loginModal.style.display = 'block';
                }
            }
        });
    }
    
    // Kayıt Ol linki
    if (registerLink && !AppState.currentUser) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            window.location.href = 'register.html';
        });
    }
    
    // Giriş Yap linki
    if (loginLink && !AppState.currentUser) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            if (loginModal) {
                loginModal.style.display = 'block';
            }
        });
    }
    
    // Modal kapatma
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            if (loginModal) {
                loginModal.style.display = 'none';
            }
        });
    }
    
    // Giriş formu
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('login-username').value.trim();
            
            if (username.length < 3) {
                alert('Kullanıcı adı en az 3 karakter olmalıdır!');
                return;
            }
            
            if (loginUser(username)) {
                alert(`Hoş geldin, ${username}!`);
                if (loginModal) {
                    loginModal.style.display = 'none';
                }
                window.location.reload();
            } else {
                alert('Kullanıcı bulunamadı! Lütfen kayıt olun.');
            }
        });
    }
    
    // Modal'dan kayıt sayfasına git
    if (registerFromLogin) {
        registerFromLogin.addEventListener('click', function(e) {
            e.preventDefault();
            if (loginModal) {
                loginModal.style.display = 'none';
            }
            window.location.href = 'register.html';
        });
    }
    
    // Modal dışına tıklayınca kapat
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });
}

function initRegisterPage() {
    console.log('Kayıt sayfası yüklendi');
    
    const registerForm = document.getElementById('register-form');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            
            if (username.length < 3) {
                alert('Kullanıcı adı en az 3 karakter olmalıdır!');
                return;
            }
            
            if (!email.includes('@') || !email.includes('.')) {
                alert('Lütfen geçerli bir e-posta adresi girin!');
                return;
            }
            
            if (registerUser(username, email)) {
                alert(`Kayıt başarılı! Hoş geldin, ${username}`);
                window.location.href = 'categories.html';
            }
        });
    }
}

function initCategoriesPage() {
    console.log('Kategoriler sayfası yüklendi');
    
    // Kullanıcı giriş yapmamışsa ana sayfaya yönlendir
    if (!AppState.currentUser) {
        alert('Lütfen önce giriş yapın!');
        window.location.href = 'index.html';
        return;
    }
    
    const categoryCards = document.querySelectorAll('.category-card');
    const difficultyButtons = document.querySelectorAll('.difficulty-btn');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const userGreeting = document.getElementById('user-greeting');
    const logoutLink = document.getElementById('logout-link');
    const quizInfo = document.getElementById('quiz-info');
    
    // Kullanıcıyı selamla
    if (userGreeting) {
        userGreeting.textContent = `Hoş geldin, ${AppState.currentUser}!`;
    }
    
    // Çıkış yap linki
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            logoutUser();
            window.location.href = 'index.html';
        });
    }
    
    // Kategori seçimi
    categoryCards.forEach(card => {
        const selectButton = card.querySelector('.btn-category');
        
        // Seç butonuna tıklama
        if (selectButton) {
            selectButton.addEventListener('click', function(e) {
                e.stopPropagation();
                selectCategory(card);
            });
        }
        
        // Kartın kendisine tıklama
        card.addEventListener('click', function(e) {
            if (e.target === card || e.target.tagName === 'H3' || e.target.tagName === 'P' || e.target.tagName === 'I') {
                selectCategory(card);
            }
        });
    });
    
    function selectCategory(card) {
        // Tüm kartlardan seçimi kaldır
        categoryCards.forEach(c => {
            c.classList.remove('selected');
        });
        
        // Bu kartı seçili yap
        card.classList.add('selected');
        
        // Kategoriyi kaydet
        AppState.selectedCategory = card.dataset.category;
        console.log('Seçilen kategori:', AppState.selectedCategory);
        
        // Yarışma başlatma butonunu aktif et
        if (startQuizBtn) {
            startQuizBtn.disabled = false;
            
            // Quiz bilgisini göster
            if (quizInfo) {
                const categoryName = card.querySelector('h3').textContent;
                quizInfo.textContent = `Seçilen kategori: ${categoryName}`;
                quizInfo.style.display = 'block';
            }
        }
    }
    
    // Zorluk seviyesi seçimi
    difficultyButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Tüm butonlardan aktif sınıfını kaldır
            difficultyButtons.forEach(btn => btn.classList.remove('active'));
            
            // Tıklanan butona aktif sınıfını ekle
            this.classList.add('active');
            
            // Zorluk seviyesini kaydet
            AppState.selectedDifficulty = this.dataset.difficulty;
            console.log('Seçilen zorluk:', AppState.selectedDifficulty);
        });
    });
    
    // Yarışma başlatma butonu
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (!AppState.selectedCategory) {
                alert('Lütfen bir kategori seçin!');
                return;
            }
            
            if (!AppState.selectedDifficulty) {
                AppState.selectedDifficulty = 'medium';
            }
            
            console.log('Quiz başlatılıyor:', AppState.selectedCategory, AppState.selectedDifficulty);
            startQuiz(AppState.selectedCategory, AppState.selectedDifficulty);
        });
    }
}

function initQuizPage() {
    console.log('Quiz sayfası yüklendi');
    
    // Kullanıcı giriş yapmamışsa ana sayfaya yönlendir
    if (!AppState.currentUser) {
        alert('Lütfen önce giriş yapın!');
        window.location.href = 'index.html';
        return;
    }
    
    // localStorage'dan quiz verilerini yükle
    const savedQuiz = localStorage.getItem('tuquiz_current_quiz');
    if (savedQuiz) {
        const quizData = JSON.parse(savedQuiz);
        AppState.quizQuestions = quizData.quizQuestions || [];
        AppState.selectedCategory = quizData.selectedCategory;
        AppState.selectedDifficulty = quizData.selectedDifficulty;
        console.log('Quiz verileri yüklendi:', AppState.quizQuestions.length, 'soru');
    }
    
    // Quiz durumunu kontrol et
    if (AppState.quizQuestions.length === 0) {
        alert('Quiz başlatılmamış! Lütfen kategori seçin.');
        window.location.href = 'categories.html';
        return;
    }
    
    // Kullanıcı bilgisini göster
    const quizUser = document.getElementById('quiz-user');
    if (quizUser) {
        quizUser.textContent = AppState.currentUser;
    }
    
    // Quiz bilgilerini göster
    const categoryDisplay = document.getElementById('quiz-category');
    const difficultyDisplay = document.getElementById('quiz-difficulty');
    const totalQuestionsDisplay = document.getElementById('total-questions');
    
    if (categoryDisplay) {
        const categoryNames = {
            'network': 'Ağ Güvenliği',
            'cryptography': 'Kriptografi',
            'ethical-hacking': 'Etik Hack',
            'web-security': 'Web Güvenliği',
            'malware': 'Zararlı Yazılımlar',
            'privacy': 'Gizlilik'
        };
        categoryDisplay.textContent = categoryNames[AppState.selectedCategory] || AppState.selectedCategory;
    }
    
    if (difficultyDisplay) {
        const difficultyNames = {
            'easy': 'Kolay',
            'medium': 'Orta',
            'hard': 'Zor'
        };
        difficultyDisplay.textContent = `Zorluk: ${difficultyNames[AppState.selectedDifficulty] || AppState.selectedDifficulty}`;
    }
    
    if (totalQuestionsDisplay) {
        totalQuestionsDisplay.textContent = AppState.quizQuestions.length;
    }
    
    // Timer başlat
    startTimer();
    
    // İlk soruyu yükle
    loadQuestion();
    
    // Cevap butonlarını ayarla
    const answerButtons = document.querySelectorAll('.answer-btn');
    const nextButton = document.getElementById('next-btn');
    const finishButton = document.getElementById('finish-btn');
    
    answerButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Tüm cevap butonlarını devre dışı bırak
            answerButtons.forEach(btn => {
                btn.disabled = true;
                btn.style.cursor = 'not-allowed';
            });
            
            // Seçilen cevabı kontrol et
            const selectedAnswer = this.dataset.answer;
            const isCorrect = checkAnswer(selectedAnswer);
            
            // Görsel geri bildirim
            if (isCorrect) {
                this.classList.add('correct');
            } else {
                this.classList.add('incorrect');
                
                // Doğru cevabı göster
                const correctButton = document.querySelector(`.answer-btn[data-answer="${getCurrentQuestion().correctAnswer}"]`);
                if (correctButton) {
                    correctButton.classList.add('correct');
                }
            }
            
            // Skoru güncelle
            document.getElementById('score').textContent = AppState.score;
            
            // Geri bildirim göster
            showFeedback(isCorrect);
            
            // Sonraki soru butonunu aktif et
            if (nextButton) {
                nextButton.disabled = false;
            }
        });
    });
    
    // Sonraki soru butonu
    if (nextButton) {
        nextButton.addEventListener('click', function() {
            // Timer'ı sıfırla
            resetTimer();
            
            // Bir sonraki soruya geç
            if (nextQuestion()) {
                loadQuestion();
                resetAnswerButtons();
                nextButton.disabled = true;
            } else {
                // Quiz'i bitir
                finishQuiz();
            }
        });
    }
    
    // Quiz'i bitir butonu
    if (finishButton) {
        finishButton.addEventListener('click', function() {
            if (confirm('Yarışmayı bitirmek istediğinize emin misiniz?')) {
                finishQuiz();
            }
        });
    }
}

function loadQuestion() {
    if (AppState.quizQuestions.length === 0) return;
    
    const question = getCurrentQuestion();
    const currentQuestionDisplay = document.getElementById('current-question');
    const questionTextDisplay = document.getElementById('question-text');
    const progressFill = document.getElementById('progress-fill');
    
    // Soru numarasını güncelle
    if (currentQuestionDisplay) {
        currentQuestionDisplay.textContent = AppState.currentQuestionIndex + 1;
    }
    
    // Soru metnini güncelle
    if (questionTextDisplay) {
        questionTextDisplay.textContent = question.question;
    }
    
    // Cevapları güncelle
    document.getElementById('answer-a').textContent = question.answers.a;
    document.getElementById('answer-b').textContent = question.answers.b;
    document.getElementById('answer-c').textContent = question.answers.c;
    document.getElementById('answer-d').textContent = question.answers.d;
    
    // İlerleme çubuğunu güncelle
    if (progressFill) {
        const progress = ((AppState.currentQuestionIndex + 1) / AppState.quizQuestions.length) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // Geri bildirimi gizle
    const feedback = document.getElementById('feedback');
    if (feedback) {
        feedback.style.display = 'none';
    }
}

function resetAnswerButtons() {
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    answerButtons.forEach(button => {
        button.disabled = false;
        button.style.cursor = 'pointer';
        button.classList.remove('correct', 'incorrect');
    });
}

function showFeedback(isCorrect) {
    const feedback = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedback-text');
    
    if (feedback && feedbackText) {
        if (isCorrect) {
            feedback.className = 'quiz-feedback correct-feedback';
            feedbackText.textContent = 'Doğru! Harika cevap.';
        } else {
            feedback.className = 'quiz-feedback incorrect-feedback';
            feedbackText.textContent = 'Yanlış cevap. Daha iyisini yapabilirsin!';
        }
        
        feedback.style.display = 'block';
    }
}

function startTimer() {
    const timerDisplay = document.getElementById('timer');
    
    if (!timerDisplay) return;
    
    // Timer'ı sıfırla
    AppState.timeLeft = 60;
    timerDisplay.textContent = AppState.timeLeft;
    
    // Önceki timer'ı temizle
    if (AppState.timer) {
        clearInterval(AppState.timer);
    }
    
    // Yeni timer başlat
    AppState.timer = setInterval(function() {
        AppState.timeLeft--;
        timerDisplay.textContent = AppState.timeLeft;
        
        if (AppState.timeLeft <= 0) {
            clearInterval(AppState.timer);
            
            // Zaman doldu, otomatik olarak cevap verilmemiş say
            const answerButtons = document.querySelectorAll('.answer-btn');
            const nextButton = document.getElementById('next-btn');
            
            // Eğer cevap verilmemişse
            if (nextButton && nextButton.disabled) {
                answerButtons.forEach(btn => {
                    btn.disabled = true;
                    btn.style.cursor = 'not-allowed';
                });
                
                // Doğru cevabı göster
                const correctButton = document.querySelector(`.answer-btn[data-answer="${getCurrentQuestion().correctAnswer}"]`);
                if (correctButton) {
                    correctButton.classList.add('correct');
                }
                
                // Geri bildirim göster
                showFeedback(false);
                
                // Sonraki soru butonunu aktif et
                nextButton.disabled = false;
            }
        }
    }, 1000);
}

function resetTimer() {
    if (AppState.timer) {
        clearInterval(AppState.timer);
    }
    startTimer();
}

function initResultsPage() {
    console.log('Sonuçlar sayfası yüklendi');
    
    // Son quiz sonucunu al
    const quizResult = JSON.parse(localStorage.getItem('tuquiz_last_result'));
    
    if (!quizResult) {
        alert('Sonuç bulunamadı!');
        window.location.href = 'index.html';
        return;
    }
    
    // Kullanıcı bilgilerini al
    const users = JSON.parse(localStorage.getItem('tuquiz_users')) || [];
    const currentUser = users.find(user => user.username === quizResult.user);
    
    // Önceki sıralamayı kaydet
    const oldLeaderboard = getLeaderboard();
    const oldRank = oldLeaderboard.findIndex(item => item.username === quizResult.user) + 1;
    
    // 1. Temel bilgileri göster
    document.getElementById('results-user').textContent = quizResult.user;
    
    // 2. Kategori adını göster
    const categoryNames = {
        'network': 'Ağ Güvenliği',
        'cryptography': 'Kriptografi',
        'ethical-hacking': 'Etik Hack',
        'web-security': 'Web Güvenliği',
        'malware': 'Zararlı Yazılımlar',
        'privacy': 'Gizlilik'
    };
    document.getElementById('result-category').textContent = categoryNames[quizResult.category] || quizResult.category;
    
    // 3. Zorluk adını göster
    const difficultyNames = {
        'easy': 'Kolay',
        'medium': 'Orta',
        'hard': 'Zor'
    };
    document.getElementById('result-difficulty').textContent = difficultyNames[quizResult.difficulty] || quizResult.difficulty;
    
    // 4. Tarihi göster
    const resultDate = new Date(quizResult.date);
    const dateStr = resultDate.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    document.getElementById('result-date').textContent = dateStr;
    
    // 5. Skor bilgilerini göster
    document.getElementById('result-score').textContent = quizResult.score;
    document.getElementById('result-correct').textContent = `${quizResult.correctAnswers}/${quizResult.totalQuestions}`;
    
    // 6. Başarı yüzdesini hesapla ve göster
    const percentage = Math.round((quizResult.correctAnswers / quizResult.totalQuestions) * 100);
    document.getElementById('result-percentage').textContent = `${percentage}%`;
    
    // 7. Sıralamayı hesapla ve göster
    const leaderboard = getLeaderboard();
    const userRank = leaderboard.findIndex(item => item.username === quizResult.user) + 1;
    const rankText = userRank > 0 ? `#${userRank}` : 'Liste dışı';
    document.getElementById('result-rank').textContent = rankText;
    document.getElementById('your-rank').textContent = rankText;
    
    // Sıralama değişikliği animasyonu
    animateRankChange(oldRank, userRank);
    
    // 8. Sonuç mesajını belirle
    const messageTitle = document.getElementById('result-message-title');
    const messageText = document.getElementById('result-message-text');
    
    if (percentage >= 90) {
        messageTitle.textContent = 'Mükemmel!';
        messageText.textContent = 'Siber güvenlik konusunda uzman seviyesindesiniz. Harika bir performans!';
    } else if (percentage >= 80) {
        messageTitle.textContent = 'Harika!';
        messageText.textContent = 'Siber güvenlik bilginiz çok iyi seviyede. Tebrikler!';
    } else if (percentage >= 70) {
        messageTitle.textContent = 'Çok İyi!';
        messageText.textContent = 'Siber güvenlik konusunda iyi bir bilgi birikiminiz var.';
    } else if (percentage >= 60) {
        messageTitle.textContent = 'İyi!';
        messageText.textContent = 'Temel bilgileriniz sağlam, biraz daha çalışmayla daha iyi olacaksınız.';
    } else if (percentage >= 50) {
        messageTitle.textContent = 'Orta';
        messageText.textContent = 'Temel bilgileriniz var, kendinizi geliştirmeye devam edin.';
    } else {
        messageTitle.textContent = 'Gelişim Fırsatı';
        messageText.textContent = 'Siber güvenlik konusunda daha fazla çalışma yapmanız gerekiyor.';
    }
    
    // 9. Liderlik tablosunu doldur
    const leaderboardBody = document.getElementById('leaderboard-body');
    if (leaderboardBody) {
        leaderboardBody.innerHTML = '';
        
        leaderboard.forEach(item => {
            const leaderboardItem = document.createElement('div');
            leaderboardItem.className = `leaderboard-item ${item.username === quizResult.user ? 'you' : ''}`;
            
            leaderboardItem.innerHTML = `
                <div class="rank-cell">${item.rank}</div>
                <div class="name-cell">${item.username}</div>
                <div class="score-cell">${item.score}</div>
                <div class="quizzes-cell">${item.quizzes}</div>
            `;
            
            leaderboardBody.appendChild(leaderboardItem);
        });
    }
    
    // 10. İstatistikleri göster
    if (currentUser) {
        document.getElementById('total-score').textContent = currentUser.totalScore || 0;
        document.getElementById('total-quizzes').textContent = currentUser.quizzesTaken || 0;
        
        // Ortalama başarı yüzdesini hesapla
        const avgPercentage = currentUser.quizzesTaken > 0 ? 
            Math.round((currentUser.totalScore / (currentUser.quizzesTaken * 100)) * 100) : 0;
        document.getElementById('average-score').textContent = `${avgPercentage}%`;
        
        // En uzun doğru cevap serisi
        const streak = quizResult.answers.reduce((max, answer, index, arr) => {
            if (answer.isCorrect) {
                let currentStreak = 1;
                for (let i = index + 1; i < arr.length; i++) {
                    if (arr[i].isCorrect) currentStreak++;
                    else break;
                }
                return Math.max(max, currentStreak);
            }
            return max;
        }, 0);
        document.getElementById('streak').textContent = streak;
    }
    
    // 11. Paylaşım butonlarını ayarla
    setupShareButtons(quizResult, percentage);
    
    // 12. Yeniden dene butonu
    const retryBtn = document.getElementById('retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', function() {
            // Aynı kategori ve zorlukta quiz başlat
            localStorage.setItem('tuquiz_retry_data', JSON.stringify({
                category: quizResult.category,
                difficulty: quizResult.difficulty
            }));
            window.location.href = 'quiz.html';
        });
    }
    
    // 13. Anasayfa butonu
    const homeBtn = document.getElementById('home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
    
    // 14. Diğer quiz butonu
    const otherQuizBtn = document.getElementById('other-quiz-btn');
    if (otherQuizBtn) {
        otherQuizBtn.addEventListener('click', function() {
            window.location.href = 'quiz.html';
        });
    }
    
    // 15. Skor çemberini güncelle
    updateScoreCircle(percentage);
    
    // 16. Görsel öğelere animasyon ekle
    const resultCards = document.querySelectorAll('.result-card');
    if (resultCards.length > 0) {
        resultCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
            card.classList.add('fade-in-up');
        });
        
        // Animasyon CSS'ini ekle
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
            
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .fade-in-up {
                animation: fadeInUp 0.6s ease-out forwards;
                opacity: 0;
            }
            
            .leaderboard-item.you {
                animation: pulse 2s infinite;
                border: 2px solid #64ffda;
            }
        `;
        document.head.appendChild(style);
    }
}