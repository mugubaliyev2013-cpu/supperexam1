const main = document.querySelector(".main");

const books = [{
        id: 1,
        title: "O'tkan kunlar",
        author: "Abdulla Qodiriy",
        genre: "Roman",
        year: 1926,
        pages: 384,
        price: 45000,
        rating: 4.9,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5hEaujuDU8fQgELvdmA_xOg-vjF2sytk1rzSup-abTA&s=10"
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qodiriy",
        genre: "Roman",
        year: 1929,
        pages: 320,
        price: 40000,
        rating: 4.8,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8o2d4WcQMBqBYpscqtiqgdMGnpHFqGLjnpUQB5beq1A&s"
    },
    {
        id: 3,
        title: "Shum bola",
        author: "G'afur G'ulom",
        genre: "Sarguzasht",
        year: 1936,
        pages: 240,
        price: 35000,
        rating: 4.7,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvpSjYUxRk454CW6xfy2dsbGMDIHdw4nLYnYKi2XLmUw&s=10"
    },
    {
        id: 4,
        title: "Sariq devni minib",
        author: "Xudoyberdi To'xtaboyev",
        genre: "Fantastika",
        year: 1968,
        pages: 280,
        price: 38000,
        rating: 4.8,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEcTKCRs9oCPO1SwupyVz-k727UKj5fERF0Xo6Y_H0EQ&s=10"
    },
    {
        id: 5,
        title: "Ikki eshik orasi",
        author: "O'tkir Hoshimov",
        genre: "Roman",
        year: 1986,
        pages: 400,
        price: 50000,
        rating: 4.9,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEgstZmhfmCtG0E_x2jMEYDeA06eDfJN-xihhr_C2ZmQ&s=10"
    },
    {
        id: 6,
        title: "Dunyoning ishlari",
        author: "O'tkir Hoshimov",
        genre: "Qissa",
        year: 1982,
        pages: 224,
        price: 32000,
        rating: 4.9,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdRi5dN4UHTMpG2aGI35JbFiuKVemtRSdVTRjlS13SmQ&s=10"
    },
    {
        id: 7,
        title: "Ufq",
        author: "Said Ahmad",
        genre: "Roman",
        year: 1976,
        pages: 480,
        price: 55000,
        rating: 4.7,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnn28nR3qpXLicyvjay4QqyH4JE7TKe1gdOAmgKZ_0UA&s=10"
    },
    {
        id: 8,
        title: "Alkimyogar",
        author: "Paulo Coelho",
        genre: "Falsafiy",
        year: 1988,
        pages: 208,
        price: 42000,
        rating: 4.6,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwsH7vfQVL4fh7JaT-zALLaBu66tBJIJhMRyjpZGIwSQ&s=10"
    },
    {
        id: 9,
        title: "Kichkina shahzoda",
        author: "Antoine de Saint-Exupery",
        genre: "Ertak",
        year: 1943,
        pages: 112,
        price: 25000,
        rating: 4.9,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLmUzHcyLGky4e7Wq3Uc_26KN4cH5c1aY5OWXuhv-Phg&s=10"
    },
    {
        id: 10,
        title: "Atom odatlar",
        author: "James Clear",
        genre: "Shaxsiy rivojlanish",
        year: 2018,
        pages: 320,
        price: 65000,
        rating: 4.8,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcoGwwXWfEr_10xH0-yLGmBnz1FIbU4xMbwfjOkDWCcg&s=10"
    },
    {
        id: 11,
        title: "Boy ota, kambag'al ota",
        author: "Robert Kiyosaki",
        genre: "Moliya",
        year: 1997,
        pages: 336,
        price: 60000,
        rating: 4.7,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZNi_QYkYedp_fNemUXv1KHNluLLMZT6Zvonswiji_hw&s=10"
    },
    {
        id: 12,
        title: "1984",
        author: "George Orwell",
        genre: "Distopiya",
        year: 1949,
        pages: 328,
        price: 48000,
        rating: 4.6,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdxcrmB9cbaU6LOIXLTogoXf6XKsNdzu3bq74sfomLKw&s=10"
    },
    {
        id: 13,
        title: "Jinoyat va jazo",
        author: "Fyodor Dostoyevskiy",
        genre: "Psixologik roman",
        year: 1866,
        pages: 560,
        price: 70000,
        rating: 4.8,
        language: "O'zbek",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ76LdxpS8yegrbcdMitwUQOtRKojfLiAjdoCW9pOLUg&s=10"
    },
    {
        id: 14,
        title: "Harry Potter",
        author: "J. K. Rowling",
        genre: "Fantastika",
        year: 1997,
        pages: 352,
        price: 75000,
        rating: 4.9,
        language: "Ingliz",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwATzDHRwZag15tjjFCUYOqzoVzTSLgsi1XY1B3fgQAQ&s=10"
    },
    {
        id: 15,
        title: "The Hobbit",
        author: "J. R. R. Tolkien",
        genre: "Fantastika",
        year: 1937,
        pages: 310,
        price: 68000,
        rating: 4.8,
        language: "Ingliz",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRd4GnA090i5Evcsrl6KChNKN2wOyUewfTbJ0aejXJWA&s=10"
    }
];

const inputValue = document.querySelector(".input-value");
const filterKitob = document.querySelector(".filter-kitob");
const sortKitob = document.querySelector(".sort-kitob");

function filterBooks() {
    const value = inputValue.value.toLowerCase().trim();
    const filterValue = filterKitob.value;
    const sortValue = sortKitob.value;

    const result = books
        .filter((book) => {
            return (
                book.title.toLowerCase().includes(value) ||
                book.author.toLowerCase().includes(value)
            );
        })
        .filter((book) => {
            if (filterValue === "roman") {
                return book.genre === "Roman";
            } else if (filterValue === "fantastika") {
                return book.genre === "Fantastika";
            } else if (filterValue === "sarguzasht") {
                return book.genre === "Sarguzasht";
            } else if (filterValue === "qissa") {
                return book.genre === "Qissa";
            }

            return true;
        })
        .sort((a, b) => {
            if (sortValue === "cheap") {
                return a.price - b.price;
            } else if (sortValue === "expensive") {
                return b.price - a.price;
            }

            return 0;
        });

    renderBook(result);
}

inputValue.addEventListener("input", filterBooks);
filterKitob.addEventListener("change", filterBooks);
sortKitob.addEventListener("change", filterBooks);

function renderBook(kitob) {
    main.innerHTML = "";

    kitob.forEach((book) => {
        const box = document.createElement("div");
        box.classList.add("box");

        const image = document.createElement("img");
        image.src = book.img;
        image.alt = book.title;

        const nom = document.createElement("h2");
        nom.textContent = book.title;

        const bilmadim = document.createElement("p");
        bilmadim.textContent = `Muallif: ${book.author}`;

        const janr = document.createElement("p");
        janr.textContent = `Janr: ${book.genre}`;

        const year = document.createElement("p");
        year.textContent = `Yil: ${book.year}`;

        const pages = document.createElement("p");
        pages.textContent = `Sahifalar: ${book.pages}`;

        const price = document.createElement("p");
        price.textContent = `Narx: ${book.price.toLocaleString("uz-UZ")} so'm`;

        const rating = document.createElement("p");
        rating.textContent = `Reyting:  ${book.rating}`;

        const til = document.createElement("p");
        til.textContent = `Til: ${book.language}`;

        box.append(image, nom, bilmadim, til, year, pages, price, rating, til);

        main.appendChild(box);
    });
}

renderBook(books);