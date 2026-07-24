// *Create an interface Book with title, author, pages. Create a type Ebook using an intersection (&) that combines Book's shape with an added fileSizeMB: number. Define a type Format = "pdf" | "epub" | "mobi" | "txt" and use it in Ebook.

interface Book {
    title: string;
    author: string;
    pages: number;
}

type Format = "pdf" | "epub" | "mobi" | "txt"

type Ebook = Book & {
    fileSizeMB: number;
    format: Format;
}

const myEBook: Ebook = {
    title: "Dune",
    author: "Frank Herbert",
    pages: 412,
    fileSizeMB: 3.2,
    format: "txt",
}

console.log(myEBook);
