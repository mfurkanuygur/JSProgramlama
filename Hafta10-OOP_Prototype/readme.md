## OOP (Object-Oriented Programming - Nesne Tabanlı Programlama)
- Programları nesneler, sınıflar, özellikler ve metotlar üzerinden tasarlamamızı sağlayan bir programlama yaklaşımıdır.
- OOP'nin amacı yalnızca **class** oluşturmak değildir. Asıl amaç, uygulamayı daha **düzenli**, **yönetilebilir**, **genişletilebilir** ve **tekrar kullanılabilir** bir yapıda geliştirmektir.
- Karmaşık kod yığınları yazmak yerine, verileri (özellikleri) ve bu veriler üzerinde işlem yapan fonksiyonları (metotları) tek bir paket içinde toplamayı hedefler.
---
- Bir örnek üzerinden düşünelim. 
- Mesela bir otomobiliniz var. 
- Bu otomobilin özellikleri (properties) nelerdir?
    - Marka
    - Model
    - Renk
    - Yıl
    - Güç
- Davranışları(Methods)
  - Çalıştırmak
  - Hızlanmak
  - Yavaşlamak
  - Durmak
  
- Farklı tüm otomobilleri tek tek üretmek yerine bir otomobil üretip bunun ilgili yerini istenilen şekilde düzeltmek, geliştirmek daha kolaydır.

---
## Temel Kavramlar: **Sınıf (Class)** ve **Nesne (Object)**

### **Sınıf (Class):** 

- Nesnelerin nasıl görüneceğini ve ne yapacağını belirleyen **taslak veya plandır**. (Örn: Bir evin mimari çizimi)

            class Car {
                constructor(brand, color) {
                    this.brand = brand;
                    this.color = color;
                }
             

                start() {
                    console.log("Araç çalıştırıldı.");
                }

                stop() {
                    console.log("Araç durduruldu.");
                }

            }




### **Nesne (Object):** 
- Bu taslaktan üretilmiş, bellekte yer kaplayan **somut varlıktır**. (Örn: O çizime göre inşa edilmiş gerçek ev)
- JavaScript'te bir sınıftan nesne oluşturmak için **new** anahtar kelimesini kullanırız.

            const car1 = new Car();
        
            car1.brand = "BMW";
            car1.color = "Black";

            const car2 = new Car(); 
        
            car2.brand = "Mercedes";
            car2.color = "Black";

- Sınıfı baz alarak oluşturduğumuz her yeni object yapısını aşağıdaki mantıkta düşünebiliriz.
    
            const car2 = {
                brand: "Mercedes",
                model: "GLA",
                color: "Black",
              

                start() {
                    console.log("Araç çalıştırıldı.");
                },

                accelerate() {
                    this.speed += 10;
                    console.log("Güncel hız:", this.speed);
                }
            };

- Bu nesneye ait özellikleri veya methodları çağırmak için:

            console.log(car2.brand)
            console.log(car2.model)
            car2.start();
            car2.accelerate(); 

- brand, model, color, speed nesnenin **özellikleridir**.
- start() ve accelerate() nesnenin **metotlarıdır**.
- **this**, ilgili nesneyi ifade eder.


--- 
- **Class ve Object yapısında dikkat etmemiz gereken 3 temel yapı var.**
  1. **Class**:
       - Nesne oluştuurmak için kullanılan şablon  
  2. **Object**:
       - Özellik ve metotları olan nesne 
  3. **Instance**:
       - Bir sınıftan oluşturulan nesne örneği

**Not:** Teknik olarak JavaScript'te bir sınıftan oluşturulan instance'lar da birer object'tir.   

- Bir başka örnek: 
  - Class: Kurabiye kalıbıdır (şekli ve kuralları belirler).
  - Object: Kalıptan çıkan pişmiş kurabiyedir (elle tutulur, kullanılabilir varlıktır).
  - Instance: Tepsideki her bir tekil kurabiyedir (kakaolu olan, fındıklı olan gibi birbirinden bağımsız kopyalardır).

--- 
### Constructor Metodu
- Bir sınıftan (class) new anahtar kelimesiyle yeni bir nesne (instance) oluşturulduğu anda **otomatik olarak çalışan** özel bir kurulum fonksiyonudur.
- En temel görevi, yeni doğan nesneye başlangıç değerlerini (ad, renk, fiyat gibi) atamak ve nesneyi kullanıma hazır hale getirmektir.
- Temel Özellikleri
    - **Otomatik çalışır:** Siz ayrıca nesne.constructor() diye çağırmazsınız; new SinifAdi() yazdığınız an arka planda tetiklenir.
    - **Tekil olma kuralı:** Bir sınıfın içinde en fazla 1 tane constructor metodu bulunabilir. Birden fazla yazarsanız JavaScript hata (SyntaxError) verir.
    - **Varsayılan davranış:** Eğer sınıfın içine hiç constructor yazmazsanız, JavaScript arka planda boş bir constructor() {} varmış gibi davranır.
    - **this ile çalışır:** İçerideki this anahtar kelimesi, o an yeni üretilmekte olan nesnenin kendisini temsil eder.


            class Urun {
            
            // 1. Nesne üretildiği an burası çalışır

                constructor(ad, fiyat) {
                    this.ad = ad;       // Dışarıdan gelen 'ad' bilgisini nesneye kaydet
                    this.fiyat = fiyat; // Dışarıdan gelen 'fiyat' bilgisini nesneye kaydet
                    this.stoktaMi = true; // Varsayılan sabit değer de atanabilir
                }

                // Normal metot (sadece çağrıldığında çalışır)
            
                bilgiVer() {
                    return `${this.ad}: ${this.fiyat} TL`;
                }
            }

            // 'new' kullandığımız anda constructor tetiklenir ve parametreleri alır
            
            const kitap = new Urun("Simyacı", 180);
            const kalem = new Urun("Dolma Kalem", 450);

            console.log(kitap.bilgiVer()); // "Simyacı: 180 TL"
            console.log(kalem.stoktaMi);   // true


--- 
## OOP'nin dört temel prensibi
Nesne tabanlı programlamanın dört temel prensibi bulunur:
1. Encapsulation (Kapsülleme)
2. Inheritance (Kalıtım)
3. Polymorphism (Çok biçimlilik)
4. Abstraction (Soyutlama)


### 1. Encapsulation (Kapsülleme)
- Encapsulation, nesnenin iç verilerini korumak ve bu verilere erişimi kontrollü hâle getirmektir.
- Neden kullanılır? Verinin yanlışlıkla veya kontrolsüz şekilde değiştirilmesini önler.
- JavaScript'te **#** işaretiyle gizli (private) alanlar oluşturulur.
  
        class BankaHesabi {

            #bakiye = 0; // Dışarıdan doğrudan erişilemez.

            paraYatir(miktar) {
                if (miktar > 0) this.#bakiye += miktar;
            }

            bakiyeGoster() {
                return `${this.#bakiye} TL`;
            }
        }

        const hesap = new BankaHesabi();
        hesap.paraYatir(500);
        console.log(hesap.bakiyeGoster()); // "500 TL"


    ### Getter ve Setter Metotları
    - Private özelliklere kontrollü erişim sağlamak için **get** ve **set** kullanabiliriz.
    - **get (Getter)**: Gizli veriyi dışarıya okuturken araya formatlama veya hesaplama eklemenizi sağlar.
    - **set (Setter)**: Gizli veriye dışarıdan yeni değer atanırken doğrulama (validation) yapmanızı sağlar; hatalı veriyi reddeder.


                class Kullanici {
                    #yas; // 1. Gizli (private) özellik tanımı (sınıfın en üstünde şarttır)

                    constructor(ad, yas) {
                        this.ad = ad;
                        this.yas = yas; // Setter'ı tetikler, doğrulama yapar
                    }

                    // 2. GETTER: Veriyi okurken çalışır
                    get yas() {
                        return `${this.#yas} yaşında`;
                    }

                    // 3. SETTER: Veriyi değiştirirken çalışır
                    set yas(yeniYas) {
                        if (yeniYas < 0 || typeof yeniYas !== "number") {
                        console.log("Hata: Geçersiz yaş değeri!");
                        return;
                        }
                        this.#yas = yeniYas; // Koşul sağlanırsa gizli alana kaydet
                    }
                }

                const kisi = new Kullanici("Zeynep", 25);

                // Okuma (Parantez () kullanılmaz, normal özellik gibi okunur)
                console.log(kisi.yas); // "25 yaşında"

                // Yazma (Normal özellik gibi değer atanır, arka planda set yas() çalışır)
                kisi.yas = -5;         // "Hata: Geçersiz yaş değeri!" (Eski değer korunur)
                kisi.yas = 30;         // Başarılı
                console.log(kisi.yas); // "30 yaşında"


        
       **Not:** get ve set birer metot gibi yazılsa da dışarıdan çağrılırken kisi.yas() şeklinde değil, normal bir özellik gibi kisi.yas şeklinde kullanılır.
       
       **Not:** Sadece get yazıp set yazmazsanız, o özellik dışarıdan okunabilir ama asla değiştirilemez hale gelir.

### 2. Inheritance(Kalıtım):
- Bir sınıfın sahip olduğu özellikleri ve metotları başka bir sınıfa aktarmasıdır. 
- Ortak özellikleri tek bir üst sınıfta toplayarak kod tekrarını önler.