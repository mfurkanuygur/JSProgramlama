## İstemci ve sunucu mimarisi (Client-Server Architecture)
Bugüne kadar JavaScript ile yaptığımız işlemlerin büyük çoğunluğu tarayıcı içerisinde gerçekleşiyordu. Örneğin:
- Bir butona tıkladığımızda metni değiştirmek,
- Bir formdan veri almak,
- Bir listeye yeni eleman eklemek,
- Bir dizideki verileri ekrana yazdırmak.

Ancak gerçek uygulamalarda veriler genellikle JavaScript kodunun içerisinde tutulmaz. Kullanıcı bilgileri, ürünler, siparişler ve diğer veriler bir sunucuda ve veritabanında saklanır.

## Client (İstemci) nedir?
- Client, sunucudan hizmet talep eden taraftır.
- Örneğin:
  - Web tarayıcısı (Chrome, Firefox)
  - Mobil uygulama
  - Masaüstü uygulaması

Bir web uygulamasında **tarayıcı** genellikle istemci görevini üstlenir.

## Server (Sunucu) nedir?
- Server, istemciden gelen istekleri karşılayan ve gerekli işlemleri gerçekleştiren taraftır.
- Örneğin:
  - Kullanıcı giriş işlemini kontrol eder.
  - Ürün listesini getirir.
  - Yeni kullanıcı kaydı oluşturur.
  - Sipariş bilgilerini kaydeder.
  - Veritabanından veri okur.
  
## Client-Server çalışma mantığı 
![client-server yapısı](images/client_server.jpg)
- **CLIENT (Tarayıcı):** Kullanıcı ürünleri görmek ister.
- **HTTP Request**: Ürünleri getir isteği
- **SERVER (Sunucu)**: İsteği karşılar ve gerekli işlemi yapar.
- **Database Query**: Veritabanından ürünleri getirir.
- **DATABASE (Veritabanı)**: Ürün bilgileri burada saklanır.
- **JSON Response**: Ürün bilgileri sunucu üzerinden istemciye döner.
- **CLIENT (Tarayıcı)**: Gelen ürünleri JavaScript ile ekranda gösterir.

**NOT**: İstemci normalde veritabanına **doğrudan bağlanmaz**. İstemci sunucuya istek gönderir. Sunucu, veritabanıyla iletişim kurar ve sonucu istemciye iletir.

Bu iletişimde iki temel kavram var:
- **Request**: İstemcinin sunucuya gönderdiği talep.
- **Response**: Sunucunun istemciye gönderdiği cevap.

## HTTP (Hypertext Transfer Protocol) nedir?
Client ve Server arasındaki iletişimin nasıl gerçekleştiğini belirleyen protokole HTTP denir.

- HTTP, istemci ve sunucunun birbirleriyle nasıl iletişim kuracağını belirler.
  - Örneğin tarayıcı bir sunucuya ürün listesini getirmesini istediğinde HTTP isteği gönderir. Sunucu da bu isteğe HTTP yanıtı verir.
- HTTP özellikleri: 
  - **İstek-Yanıt (Request-Response) Modeli:** İletişimi her zaman istemci başlatır; sunucu pasif bekler ve gelen her isteğe karşılık bir yanıt üretir.
  - **Durumsuzluk (Stateless):** Her HTTP isteği birbirinden bağımsızdır. Sunucu, önceki isteklerin oturum bilgisini varsayılan olarak kendi belleğinde tutmaz; kimlik doğrulama veya sepet gibi durumlar, Cookie, Authorization başlıkları veya sunucu dışı oturum depolarıyla yönetilir.
  - **Metotlar (Fiiller) ve Semantik:** İsteğin amacını belirtir. En yaygın metotlar veri okuma için GET, yeni kaynak oluşturma için POST, tam güncelleme için PUT, kısmi güncelleme için PATCH ve silme için DELETE şeklindedir.
  - **Durum Kodları (Status Codes):** İşlemin sonucunu üç haneli kodlarla bildirir


### HTTP Durum Kodları:
- **200 OK** : İstek başarılı.
- **201 Created:** Yeni bir kaynak oluşturuldu.
- **202 Accepted**: İstek kabul edildi, işlem henüz tamamlanmamış olabilir.
- **204 No Content**: İstek başarılı, yanıt gövdesi yok.
---
- **301 Moved Permanently:** Kaynak kalıcı olarak başka bir adrese taşındı.
---
- **400 Bad Request**: İstek hatalı veya geçersiz.
- **401 Unauthorized**: Geçerli kimlik doğrulaması yapılmamış.
- **403 Forbidden**: İstek anlaşıldı ancak erişime izin verilmiyor.
- **404 Not Found**: İstenen kaynak bulunamadı.
- **409 Conflict**: İstek mevcut kaynak durumuyla çakışıyor.
---
- **500 Internal Server Error**: Sunucuda beklenmeyen bir hata oluştu.
- **503 Service Unavailable**: Sunucu geçici olarak hizmet veremiyor.

---
- **response.status** sunucudan dönen HTTP durum kodunu verir.
- **response.ok**, durum kodu 200–299 aralığındaysa true döndürür.

**NOT**: Ancak response.ok kullanımında bir noktaya dikkat etmek gerekmekte. Sunucuya ulaşabildiğiniz sürece fetch(), sayfa bulunamasa (404) veya sunucu çökse (500) bile "bağlantı kuruldu" kabul eder ve hata fırlatmaz. Hatanın ne olduğunu kontrol etmek size kalır.


        async function urunleriGetir() {
        try {
            const response = await fetch("https://api.ornek.com/products");

            // 200-299 arası değilse (örneğin 404 veya 500 ise) hata fırlat
            if (!response.ok) {
            throw new Error("Sunucu hatası: " + response.status);
            }

            const veriler = await response.json();
            return veriler;
        } catch (hata) {
            // Hem internet kopması hem de yukarıdaki 404/500 hatası buraya gelir
            console.log("İşlem başarısız:", hata.message);
        }
        }

* if (!response.ok) satırı sayesinde, 404 veya 500 gibi hataları da yakalayıp catch bloğunda tek yerden yönetirsiniz.

### HTTP ve HTTPS farkı
- HTTP ile HTTPS arasındaki en önemli fark **iletişimin güvenliğidir**.

- **HTTP**	
    - Şifreli iletişim sağlamaz.	
    - Veri aktarımı korunmasızdır.	
    - Genellikle 80 portunu kullanır.	
- **HTTPS**
  - TLS ile iletişim şifrelenir.
  - Aktarılan veriler şifrelenir.
  - Genellikle 443 portunu kullanır.

**NOT:** HTTPS kullanılması uygulamanın tamamen güvenli olduğu anlamına gelmez. Yalnızca istemci ile sunucu arasındaki iletişimin güvenliğini artırır.

## API nedir? 
- İki yazılımın belirli kurallar ve standartlar üzerinden birbirine istek gönderip yanıt alarak iletişim kurmasını sağlayan aracı yapıdır. 
- Kısaca bir yazılımın sunduğu özellikleri ve verileri başka yazılımların kullanmasına izin verir.


- **Nasıl Çalışır?**
    - **Sözleşme (Contract):** Hangi adrese (endpoint), hangi metotla (GET, POST vb.) ve hangi veri formatında istek atılacağı bellidir.
    - **Soyutlama:** İstemci yalnızca isteği gönderir ve yanıtı alır; sunucunun arka planda hangi dili kullandığını veya veritabanını nasıl sorguladığını bilmesine gerek yoktur.
    - **Güvenlik ve Sınırlandırma:** Yetkisiz erişimi önlemek için çoğu zaman API anahtarı (API key), kimlik doğrulama belirteci ve şifreleme kullanılır.
![api türleri](images/API_türleri.png)
### REST API
- REST API (Representational State Transfer API), 
- İstemci-sunucu mimarisinde kaynakların (resources — örneğin ürünler, kullanıcılar, siparişler) URL'ler üzerinden tanımlanıp HTTP protokolü kurallarıyla yönetildiği yaygın bir web servis yaklaşımıdır.
- Örnek olarak "/products" isteği ve dönen JSON verisi, tipik bir REST API etkileşimidir.

- REST API'lerin yaygın özellikleri:
  - HTTP protokolünü kullanır.
  - Kaynak (Resource) odaklıdır.
  - HTTP metotlarından yararlanır.
  - Genellikle JSON formatında veri alışverişi yapar.
  - İstekler arasında sunucunun istemciye ait oturum durumunu saklamasını zorunlu kılmayan stateless yaklaşımını benimser.
  
#### Resources(Kaynak) Kavramı
- REST API'de işlemler genellikle kaynaklar üzerinden gerçekleştirilir.
  - /products	 -> Ürünler
  - /users -> Kullanıcılar
  - /orders -> Siparişler
- Bu adreslere **endpoint** denir. **Endpoint, API üzerinden belirli bir kaynağa veya işleme erişmek için kullanılan adrestir**.

## HTTP metotları (HTTP Methods)
- HTTP metotları, sunucuya hangi işlemi gerçekleştirmek istediğimizi bildirir.
  - Verileri görüntülemek istiyorsak **GET**,
  - Yeni veri eklemek istiyorsak **POST**,
  - Mevcut veriyi güncellemek istiyorsak **PUT** veya **PATCH**,
  - Veriyi silmek istiyorsak **DELETE** kullanırız.
### GET: 
- Sunucudan veri almak/okumak için kullanılır.
        
        async function getUsers() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            console.log(data);
        }
### POST:
- Sunucuya yeni veri göndermek/yeni kaynak oluşturmak için kullanılır. 

        async function createUser() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    {
                        name: "Ahmet",
                        email: "ahmet@example.com"
                    }
                  )
            });

            const data = await response.json();
            console.log(data);
        }
  
### PUT ve PATCH 
- **PUT**: Mevcut kaynağın **tamamını** güncellemek
- **PATCH**: Mevcut kaynağın **belirli kısımlarını** güncellemek
- <u>PUT ile güncellemede eksik alan varsa silinmiş sayılır.</u>
- <u>Güncellenecek verinin kaynağını belirtmek zorundasınız.</u>
- **PUT Örneği**
  
        async function updateUser() {
            const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(
                    {
                        name: "Mehmet",
                        email: "mehmet@example.com"
                    }
                )
            });

            const data = await response.json();
            console.log(data);
        }
- PATCH örneği
- 
            async function patchUser() {
                const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(
                        {
                            email: "yeniemail@example.com"
                        }
                    )
                });

                const data = await response.json();
                console.log(data);
            }
### DELETE: 
- Bir veriyi silmek için kullanılır.
- <u>Silinecek verinin kaynağını belirtmek zorundasınız.</u>

              async function deleteUser() {
                  const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
                      method: "DELETE"
                  });

                  console.log("Silme işlemi tamamlandı");
              }

### Idempotent Kavramı
- Idempotent, bir işlemin veya fonksiyonun aynı girdilerle bir kez veya üst üste defalarca çalıştırılması durumunda bile sistemde aynı sonucu üretmesi ve ekstra bir yan etki yaratmaması özelliğidir.
- Aynı istek kaç kez yapılırsa yapılsın sonuç değişmiyorsa:
      
    * ✔ GET
    * ✔ PUT
    * ✔ DELETE
    * ❌ POST
### Non-Idempotent Kavramı
- Birden fazla kez çalıştırıldığında sunucuda farklı etkiler (yeni kayıtlar) yaratan metotlardır.
    - POST.
### Safe Metot
- HTTP standartlarına göre bir metodun Safe olması, o metodun sunucudaki veriyi değiştirmemesi, silmemesi veya güncellememesi anlamına gelir. Yani bu metotlar sadece veri okuma (salt okunur) amaçlıdır.
    - ✔ GET

**NOT**: "Safe" metot aynı zamanda "Idempotent"tır, ancak her "Idempotent" metot "Safe" değildir. 

--- 
![http metotları](images/HTTP_metotları.png)
### Request - Response Yapısı

📤 Request:

        URL
        Method (GET, POST…)
        Headers
        Body (isteğe bağlı)

📥 Response:

        Status Code
        Headers
        Body
---
        fetch("https://api.site.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        })

- **JSON.stringify()**: JavaScript nesnesini JSON metnine dönüştürür.
- **response.json()**: Sunucudan gelen JSON yanıtını JavaScript verisine dönüştürür.

## CRUD nedir?
CRUD, veritabanı üzerinde gerçekleştirilen dört temel işlemin baş harflerinden oluşur.

- C – Create (Oluşturma)
- R – Read (Okuma)
- U – Update (Güncelleme)
- D – Delete (Silme)

**NOT**: CRUD, veriler üzerinde gerçekleştirdiğimiz işlemlerin genel adıdır. HTTP metotları ise bu işlemleri HTTP üzerinden gerçekleştirmek için kullandığımız yöntemlerdir.