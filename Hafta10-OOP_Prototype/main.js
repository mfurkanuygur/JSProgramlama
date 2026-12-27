// JavaScript OOP Uygulaması: Kütüphane Yönetim Sistemi
//  Sıralı uygulama

// 1. Sınıf oluşturma (Class)

// Book adında bir sınıf oluşturun.
// title adında kitap adı özelliği tanımlayın.
// author adında yazar özelliği tanımlayın.
// pageCount adında sayfa sayısı özelliği tanımlayın.

// 2. Constructor kullanımı

// Oluşturduğunuz sınıfa bir constructor() metodu ekleyin.
// Kitap adı, yazar ve sayfa sayısı constructor üzerinden alınmalıdır.
// Alınan değerler nesnenin özelliklerine atanmalıdır.

// Örneğin:
// const book1 = new Book("1984", "George Orwell", 328);
// const book2 = new Book("Suç ve Ceza", "Dostoyevski", 687);


// 3. Nesne oluşturma (Instance)

// Book sınıfından en az üç farklı kitap nesnesi oluşturun.
// Her kitabın bilgilerini farklı belirleyin.


// 4. Metot oluşturma (Methods)

// Book sınıfına showInfo() adında bir metot ekleyin.
// Kitabın adını ekrana yazdırın.
// Yazarını ekrana yazdırın.
// Sayfa sayısını ekrana yazdırın.
// Oluşturduğunuz kitap nesneleri üzerinden bu metodu çalıştırın.

// 5. Özellik güncelleme

// Book sınıfına updatePageCount(newPageCount) adında bir metot ekleyin.
// Kitabın sayfa sayısını güncelleyin.
// Yeni sayfa sayısını ekrana yazdırın.
// Negatif veya sıfır değerlerin atanmasını engelleyin.

// 6. Encapsulation (Kapsülleme)

// Book sınıfındaki pageCount özelliğini private hâle getirin.
// Özelliği #pageCount olarak tanımlayın.
// Sayfa sayısını okumak için get pageCount() getter metodu oluşturun.
// Sayfa sayısını değiştirmek için set pageCount(value) setter metodu oluşturun.
// Negatif veya sıfır değer girilmesini engelleyin.

// 7. Inheritance (Kalıtım)

// Book sınıfından türetilmiş EBook adında yeni bir sınıf oluşturun.
// EBook, Book sınıfından kalıtım almalıdır.
// fileSize adında yeni bir özellik ekleyin.
// Constructor içerisinde super() kullanın.

// Örneğin:
// const ebook1 = new EBook(
//     "JavaScript",
//     "John Doe",
//     300,
//     15
// );
// Burada son değer dosya boyutunu (MB) ifade etmektedir.

// 8. Method Overriding (Metot Ezme)

// EBook sınıfında showInfo() metodunu yeniden tanımlayın.
// Kitap adı, yazar ve sayfa sayısını gösterin.
// Ayrıca dosya boyutunu da ekrana yazdırın.

// 9. Polymorphism (Çok Biçimlilik)

// Aşağıdaki nesneleri tek bir dizide tutun:
// İki adet Book nesnesi
// Bir adet EBook nesnesi
// Dizideki bütün nesneler için showInfo() metodunu bir döngüyle çalıştırın.
// Her nesnenin kendi sınıfındaki showInfo() metodunun çalıştığını gözlemleyin.

// 10. Static metot kullanımı

// Book sınıfına static comparePages(book1, book2) adında bir metot ekleyin.
// İki kitabın sayfa sayılarını karşılaştırın.
// Sayfa sayısı fazla olan kitabın adını döndürün.
// Metodu nesne oluşturmadan sınıf üzerinden çağırın.
// Örneğin: Book.comparePages(book1, book2);


// 11. Uygulamayı tamamlayın
// Oluşturduğunuz bütün sınıfları kullanarak aşağıdaki işlemleri gerçekleştirin:
// Üç kitap nesnesi oluşturun.
// Kitapların bilgilerini listeleyin.
// Bir kitabın sayfa sayısını güncelleyin.
// Bir elektronik kitap oluşturun.
// Bütün kitapları tek bir dizide toplayın.
// Kitapların bilgilerini döngüyle ekrana yazdırın.
// En fazla sayfaya sahip kitabı bulun.