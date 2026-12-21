## JavaScript Modülleri
- JavaScript'te şimdiye kadar bütün kodlarımızı tek bir .js dosyası içerisinde yazdık. Ancak uygulamalar büyüdükçe bu yaklaşım yönetilmesi zor bir hâle gelir.

- Örneğin bir e-ticaret uygulaması geliştirdiğimizi düşünelim. Ürün işlemleri, kullanıcı işlemleri, sepet işlemleri ve API bağlantıları gibi farklı sorumluluklarımız olacaktır. Bunların tamamını tek dosyada tutmak yerine farklı dosyalara ayırmak daha doğru bir yaklaşımdır.
  
  ---
- **Modül**, JavaScript kodlarının belirli görev ve sorumluluklara göre farklı dosyalara ayrılmasıdır.
- Her JavaScript dosyası kendi içerisinde değişken, fonksiyon, sınıf ve diğer yapıları barındırabilir. Bu yapıları başka dosyalarda kullanabilmek için **export** ve **import** ifadelerinden yararlanırız.
  
- Modüler programlamanın avantajları:
  - Kodların daha düzenli olmasını sağlar.
  - Kod tekrarını azaltır.
  - Kodun bakımını ve geliştirilmesini kolaylaştırır.
  - Farklı dosyalardaki kodların yeniden kullanılmasını sağlar.
  - Büyük projelerde ekip çalışmasını kolaylaştırır.

### Export nedir?
- **export**, bir JavaScript dosyasında tanımlanan değişken, fonksiyon veya sınıfın başka dosyalardan kullanılabilmesini sağlar.
- Başka bir ifadeyle, bir dosyadaki kodları dışarıya açmak için kullanılır.

- JavaScript'te iki temel export yöntemi vardır:
  1. Named Export
  2. Default Export
        
    ---
    ### Named Export (İsimlendirilmiş dışa aktarma)
    
    - Bir dosyadan birden fazla değişken, fonksiyon veya sınıfı dışarıya aktarmamızı sağlar.

            export const pi = 3.14;

            export function add(a, b) {
                return a + b;
            }

            export function multiply(a, b) {
                return a * b;
            }

        veya
            
            const pi = 3.14;

            function add(a, b) {
                return a + b;
            }

            function multiply(a, b) {
                return a * b;
            }

            export { pi, add, multiply };
    ### Default Export (Varsayılan dışa aktarma)
    - Bir dosyadan tek bir ana değeri varsayılan olarak dışarı aktarmak için kullanılır.
          
            class User {
                constructor(name, age) {
                    this.name = name;
                    this.age = age;
                }

                showInfo() {
                    console.log(this.name, this.age);
                }
            }

            export default User;
    - Burada User sınıfı varsayılan olarak dışarı aktarılmıştır.
    - **NOT**: Bir dosyada **yalnızca bir adet default export bulunabilir**.
--- 
### Import nedir?
- import, başka bir JavaScript dosyasından dışarı aktarılmış olan değişken, fonksiyon veya sınıfları mevcut dosyamızda kullanmamızı sağlar.
- JavaScript'te iki temel export yöntemi vardır:
  1. Named Export
  2. Default Export
    --- 
    ### Named Import
    - Named Export ile dışarı aktarılan yapıları içeri aktarmak için kullanılır.
    - Aşağıda örnek olarak verilmiş fonksiyonlar dışarı aktarılmak isteniyor:

            export function add(a, b) {
                return a + b;
            }

            export function multiply(a, b) {
                return a * b;
            }
    - Bu fonksiyonları içeri almak için dikkat edilmesi gereken noktalar vardır:
        1. **Süslü parantez kullanılır.**
        2. **İsimler export edilen isimlerle aynı olmalıdır.**
        3. **Dosya yolu belirtilmelidir.**

           
                import { add, multiply } from "./math.js";

                console.log(add(10, 20));
                console.log(multiply(5, 4));

    ### Default Import
    - Default Export ile dışarı aktarılan yapıları içeri almak için kullanılır.    

            export default class User {
                constructor(name) {
                    this.name = name;
                }

                showName() {
                    console.log(this.name);
                }
            }
    - Yukarıda verilen kodu import edip kullanmak için aşağıdaki yapıyı yazarız:

            import User from "./user.js";

            const user1 = new User("Ahmet");
            user1.showName();

**NOT**: Default Import işleminde süslü parantez kullanmayız. Ayrıca import sırasında farklı bir isim de verebiliriz.

- export const x = 10  	====>> Named Export
- export default function()	====>> Default Export
- "import { x } from ""./file.js""" ====>>	Named Import
- "import x from ""./file.js""" ====>>	Default Import
- "import { x as y } from ""./file.js""" ====>>	Yeniden isimlendirme
- "import * as math from ""./math.js"""	 ====>> Tüm named export'ları tek isim altında alma

            import * as math from "./math.js";

            console.log(math.add(10, 20));
            console.log(math.multiply(5, 4));

**NOT**: HTML dosyasına ana JavaScript dosyasını bağlarken **type="module"** eklemeyi unutmayın. 

            <script type="module" src="./main.js"></script>


--- 
--- 
## OOP (Object Oriented Programming)
- JavaScript'te OOP, kodlarımızı nesneler ve sınıflar etrafında organize etmemizi sağlayan bir programlama yaklaşımıdır.