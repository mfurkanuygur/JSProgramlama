## Senkron JavaScript (Synchronous JavaScript)
- JavaScript normal şartlarda tek bir ana iş parçacığında kodları sırayla çalıştırır. Buna senkron çalışma denir.

        console.log("Birinci işlem");
        console.log("İkinci işlem");
        console.log("Üçüncü işlem");

    Çıktı:

        Birinci işlem
        İkinci işlem
        Üçüncü işlem

- Burada her işlem tamamlandıktan sonra sonraki işlem gerçekleştirilir.

- Bunu günlük hayattan bir örnekle açıklayabiliriz: 
  - Bir bankada tek gişe olduğunu düşünelim. İlk müşterinin işlemi tamamlanmadan ikinci müşterinin işlemi başlamaz.JavaScript'in senkron çalışma mantığı da buna benzer.

## Asenkron JavaScript (Asynchronous JavaScript)
- Asenkron JavaScript, bazı işlemlerin tamamlanmasını beklerken diğer kodların çalışmaya devam edebilmesini sağlar.

- Örneğin:
  - Bir sunucudan veri almak.
  - Bir dosyanın yüklenmesini beklemek.
  - Zamanlayıcı kullanmak.
  - API istekleri gerçekleştirmek.
  - Veritabanından veri almak.
- Bu işlemler zaman alabilir. JavaScript'in bütün uygulamayı bu işlemler tamamlanana kadar bekletmesi istenmez.
  
        console.log("Birinci işlem");

        setTimeout(function () {
            console.log("İkinci işlem");
        }, 2000);

        console.log("Üçüncü işlem");

    Çıktı
        
        Birinci işlem
        Üçüncü işlem
        İkinci işlem

- Neden böyle?? 
1. Birinci işlem hemen çalışır.
2. setTimeout() geri çağrılacak fonksiyonu zamanlayıcıya kaydeder.
3. JavaScript sonraki satırdan devam eder.
4. Üçüncü işlem çalışır.
5. İki saniye sonra zamanlayıcıdaki fonksiyon çalıştırılmak üzere Event Loop aracılığıyla sıraya alınır.

## JavaScript Asenkron Yapıyı Nasıl Yönetir?
Asenkron JavaScript'te dört önemli kavram bulunur: 
1. Call Stack
2. Web APIs
3. Callback Queue
4. Event Loop

    ### Call Stack (Çağrı Yığını)
    - JavaScript fonksiyonları çalıştırırken bir çağrı yığını kullanır.

            function birinci() {
                console.log("Birinci fonksiyon");
            }

            function ikinci() {
                birinci();
                console.log("İkinci fonksiyon");
            }

            ikinci();

        Çıktı: 

            Birinci fonksiyon
            İkinci fonksiyon

    - "ikinci()"" fonksiyonu çalıştığında önce birinci() çağrılır. Birinci fonksiyon tamamlanır ve ardından ikinci fonksiyonun kalan kısmı çalışır.

    - Call Stack, fonksiyonların çalışma sırasını takip eder. Son giren ilk çıkar (LIFO) mantığıyla çalışır.
    
    ### Web APIs
    - Tarayıcı, JavaScript'in kendisinin doğrudan gerçekleştirmediği bazı işlemleri Web API'leri aracılığıyla yönetir.
    - Örneğin:
      - setTimeout()
      - setInterval()
      - DOM olayları
      - fetch()
      - Kullanıcı etkileşimleri
    - JavaScript bir zamanlayıcı başlattığında beklemek zorunda kalmaz. Tarayıcı bu zamanlayıcıyı yönetirken JavaScript diğer kodları çalıştırabilir
  
    - Beyin ve Alet Çantası örneği
      - Beyin: Javascript
      - Alet Çantası: Tarayıcının sunduğu Web API'ler
    - Ya da JavaScript ile bir kod yazdığınızda, gerçekleştirmek istediğiniz "çevre" işleri tarayıcı yapar.
    ### Callback Queue (Görev Kuyruğu)
    - Asenkron bir işlem tamamlandığında çalıştırılması gereken callback fonksiyonları uygun görev kuyruğuna alınır.

    ### Event Loop (Olay Döngüsü)
    - Event Loop, Call Stack'in boş olup olmadığını kontrol eder. Uygun olduğunda kuyruktaki görevlerin çalıştırılmasını sağlar.

  ---
- Tüm bunları bir örnek üzerinden açıklarsak:

- Bir banka sırası düşünelim. JavaScript'te sadece tek bir banka memuru (Call Stack) vardır. Bu memur aynı anda sadece bir kişiyle ilgilenebilir.
Süreç aynen şöyle işler:

1. Bankadaki Gişe İşlemleri (Senkron Kod)

    - Siz bankaya girip sıradaki memurun karşısına geçersiniz. Memur sizin işleminizi (normal, düz kodları) bitirmeden bir sonraki işe geçmez.

2. Arka Planda Bekleyen İşler (Asenkron İşlemler)

    - Diyelim ki memura "Benim bir de imza onaylatmam lazım ama onun için sistemden onay gelmesi 5 dakika sürermiş" dediniz. Memur size "Sen git şu bekleme koltuklarında (Callback Queue) otur, onay gelince sıraya girersin, ben bu sırada diğer müşterilere bakayım" der.
    - setTimeout ile süre vermek veya internetten veri indirmek, bu onay mekanizmasını arka planda beklemektir.

3. Sıraya Girme (Callback Queue)

    - Arka plandaki onay geldiği an, sizin işleminiz (yani fonksiyonunuz) bekleme sırasına (Callback Queue) girer. Artık sıranın size gelmesini beklersiniz.

4. Sıra Matik Memuru (Event Loop)

    - Ortamda bir de sürekli sırayı kontrol eden bir görevli vardır. Bu görevli gişedeki memura bakar.
    - Eğer memurun önünde hiç müşteri kalmadıysa (Call Stack tamamen boşaldıysa), gider bekleme sırasındaki (Callback Queue) ilk kişiyi alır ve memurun karşısına oturtur.

--- 
- Başka bir örnek
        
        console.log("1");

        setTimeout(() => {
            console.log("2");
        }, 0);

        Promise.resolve().then(() => {
            console.log("3");
        });

        console.log("4");

    Çıktı

        1
        4
        3
        2
**Not:** setTimeout(..., 0) işlemin hemen çalışacağı anlamına gelmez. Sadece en erken uygun zamanda çalıştırılmak üzere zamanlandığını ifade eder.

--- 
### Callback Fonksiyonları

- Asenkron JavaScript'in temel taşlarından biri Callback fonksiyonlarıdır.

- Callback, başka bir fonksiyona parametre olarak gönderilen ve daha sonra çağrılan fonksiyondur.

- Örnek:
        
        function selamVer(isim, callback) {

            console.log("Merhaba " + isim);

            callback();

        }

        function bitir() {
            console.log("İşlem tamamlandı");
        }

        selamVer("Ali", bitir);
    Çıktı:

        Merhaba Ali
        İşlem tamamlandı

--- 
### Callback Hell (Callback Cehennemi)
- Birden fazla asenkron işlemi birbirinin tamamlanmasına bağlı olarak gerçekleştirmek istediğimizde callback yapıları iç içe geçebilir.

        setTimeout(function () {

            console.log("Kullanıcı alındı");

            setTimeout(function () {

                console.log("Ürünler alındı");

                setTimeout(function () {

                    console.log("Sipariş oluşturuldu");

                }, 1000);

            }, 1000);

        }, 1000);

- Bu yapı zamanla karmaşıklaşır. Buna **Callback Hell** denir.

- Callback Hell probleminin çözümünde Promise ve Async/Await yapıları önemli rol oynar.
--- 

### Promise (Söz Verme Yapısı)
- Promise, JavaScript'te asenkron işlemlerin sonucunu temsil eden bir nesnedir.

- Bir işlem hemen sonuçlanmayabilir. Promise, bize işlemin gelecekte başarılı veya başarısız olacağını ifade eden bir yapı sunar.

- Örneğin bir sunucudan kullanıcı bilgisi istediğimizi düşünelim. Sunucu henüz cevap vermemiş olabilir. Bu durumda Promise bize işlemin sonucunu bekleyebileceğimiz bir nesne sağlar.
 
    - Pending
        - Beklemede
        - İşlem henüz tamamlanmadı.

    - Fulfilled
        - Başarılı
        - İşlem başarıyla tamamlandı.

    - Rejected
        - Reddedildi
        - İşlem başarısız oldu.

### Promise Oluşturma 
- Promise oluşturmak için **new Promise()** kullanılır.

        const sonuc = new Promise((resolve, reject) => {

            let basarili = true;

            if (basarili) {
                resolve("İşlem başarılı!");
            } else {
                reject("İşlem başarısız!");
            }
        });

- Burada iki önemli fonksiyon vardır:
  - **resolve()**: Promise işlemini başarılı olarak tamamlar.
  - **reject()**: Promise işlemini başarısız olarak tamamlar.
- Bu iki fonksiyon Promise'in sonuçlandırılmasını sağlar.

### then() Kullanımı
- Promise başarılı olduğunda çalıştırılacak işlemleri belirlemek için then() kullanılır.

        sonuc.then(function (veri) {

            console.log(veri);

        });

    Çıktı: 

        İşlem başarılı!

**NOT:** then() içerisindeki fonksiyona resolve() ile gönderilen değer aktarılır.

### catch() Kullanımı
- Promise başarısız olduğunda çalışacak işlemleri belirlemek için catch() kullanılır.

        sonuc
            .then(function (veri) {

                console.log(veri);

            })
            .catch(hata => {
                console.log(hata);
            });

**NOT:** catch() içerisindeki fonksiyona reject() ile gönderilen değer aktarılır.

### finally() Kullanımı
- İşlem başarılı veya başarısız olsa da çalıştırılmasını istediğimiz kodları finally() içerisine yazarız.

        sonuc
            .then(veri => console.log(veri))
            .catch(hata => console.log(hata))
            .finally(() => {
                console.log("İşlem sona erdi");
            });


--- 
### Promise ile işlem zinciri oluşturma
- Örnek
        
        function veriGetir() {

            return new Promise((resolve) => {

                setTimeout(() => {
                    resolve(100);
                }, 2000);

            });

        }

        veriGetir()
            .then(veri => {
                console.log("Gelen veri:", veri);
                return veri * 2;
            })
            .then(yeniVeri => {
                console.log("İki katı:", yeniVeri);
            })
            .catch(hata => {
                console.log("Hata:", hata);
            });

    Çıktı: 

        Gelen veri: 100
        İki katı: 200

**NOT**: Bir then() içindeki iş bitmeden, sonraki then() çalışmaz.

--- 

## Fetch API – Sunucudan Veri Alma

- **Soru**: Bir web sayfasında kullanıcılar, ürünler veya haberler vb. nasıl gösterlir?
- **Cevap**: API (Application Programming Interface), farklı yazılım sistemlerinin birbiriyle iletişim kurmasını sağlayan arayüzdür.

- Örnek
  - Örneğin bir e-ticaret uygulaması düşünelim:
  - Kullanıcı ürünler sayfasını açar.
  - **JavaScript sunucuya istek gönderir.**
  - Sunucu ürün bilgilerini döndürür.
  - JavaScript gelen verileri HTML üzerinde gösterir.
- Bu işlemlerde Fetch API kullanılabilir.

### fetch() Nedir?
- fetch(), HTTP istekleri gerçekleştirmek için kullanılan JavaScript API'sidir.

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {
                console.log(data);
            })
            .catch(error => {
                console.log("Hata:", error);
            });

  - Kodun çalışma mantığı:
  1. fetch() belirtilen adrese istek gönderir.
  2. Sunucudan cevap gelir.
  3. response.json() cevap gövdesini JSON olarak ayrıştırır.
  4. data içerisinde JavaScript verisi bulunur.
  5. Hata oluşursa catch() çalışır.

**NOT**: fetch() bir Promise döndürür. response.json() da Promise döndürür. 

--- 
### JSON Nedir?
JSON (JavaScript Object Notation), verilerin sistemler arasında aktarılması için kullanılan metin tabanlı bir veri formatıdır.

        {
            "id": 1,
            "name": "Ali",
            "email": "ali@example.com"
        }
#### Fetch ile DOM Üzerinde Veri Gösterme
Şimdi API'den kullanıcıları alıp HTML sayfasında gösterelim.
        
- HTML

        <h2>Kullanıcı Listesi</h2>

        <ul id="kullanicilar"></ul>

- JavaScript

        const liste = document.querySelector("#kullanicilar");

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {

                data.forEach(kullanici => {

                    const li = document.createElement("li");

                    li.textContent = kullanici.name;

                    liste.appendChild(li);

                });

            })
            .catch(error => {
                console.log("Veri alınamadı:", error);
            });

#### HTTP Durum Kodlarını Kontrol Etme
- fetch() sunucudan 404 veya 500 gibi HTTP cevapları aldığında otomatik olarak catch() çalıştırmaz.
- Bu nedenle response.ok kontrol edilmelidir.

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {

                if (!response.ok) {
                    throw new Error("Sunucu hatası: " + response.status);
                }

                return response.json();

            })
            .then(data => {
                console.log(data);
            })
            .catch(error => {
                console.log(error.message);
            });

--- 
## Async / Await

- Async/Await, Promise tabanlı asenkron işlemleri daha kolay okunabilir bir sözdizimiyle yazmamızı sağlar.
        
    - Fetch ile

            fetch("https://jsonplaceholder.typicode.com/users")
                .then(response => response.json())
                .then(data => {
                    console.log(data);
                })
                .catch(error => {
                    console.log(error);
                });

    - async/await ile
        
            async function kullanicilariGetir() {

                try {
                    const response = await fetch(
                        "https://jsonplaceholder.typicode.com/users"
                    );

                    if (!response.ok) {
                        throw new Error("Sunucu hatası!");
                    }

                    const data = await response.json();

                    console.log(data);

                } catch (error) {

                    console.log("Hata:", error.message);

                }

            }

            kullanicilariGetir();

### async Nedir?
- Bir fonksiyonun asenkron olarak tanımlanmasını sağlar

        async function veriGetir() {

            return "Merhaba";

        }

### await Nedir?
- await, bir Promise'in sonucunu bekler ve sonucu elde ettikten sonra fonksiyonun devam etmesini sağlar.

        async function hesapla() {

            const sonuc = await Promise.resolve(100);

            console.log(sonuc);

        }

        hesapla();

### try / catch Kullanımı
- Async/Await ile hata kontrolü yapmak için genellikle try/catch kullanılır.

        async function veriGetir() {

            try {

                const response = await fetch("https://jsonplaceholder.typicode.com/users");

                if (!response.ok) {
                    throw new Error("İstek başarısız!");
                }

                const data = await response.json();

                console.log(data);

            } catch (error) {

                console.log(error.message);

            }

        }

- try: Hata oluşabilecek kodlar.
- catch: Hata oluştuğunda çalışacak kodlar.