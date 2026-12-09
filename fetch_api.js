// TODO: Store the API's base URL in a constant
 const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/"

// TODO: Use fetch() with .then() to get all books and log them to the console
   fetch(API_URL)
      .then(response => response.json())
      .then(response => console.log(response.books))
  
// TODO: Rewrite the same request as an async function using async/await
 async function myDisplayBooks() {
   const response = await fetch(API_URL);
   const data = await response.json();
   console.log(data.books);
 }
 myDisplayBooks()
// TODO: Fetch a single book by its id and log its title and year using a template literal
async function fetchBook() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    const book = data.books.find(b => b.id === 12);

    if (book) {
      console.log(`${book.title}, (${book.year})`);
    }
  } catch (error) {
    console.error("Failed to fetch book", error);
  }
}

fetchBook();

// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
async function getBook(id) {
  try {
    const response = await fetch(`https://matthew-dean-brown.github.io/lifechoices_api/books/${999}`);

    if (!response.ok) {
      throw new Error(`HTTP error think again! status: ${response.status} ${response.statusText}`);
    }

    const book = await response.json();
    console.log('Book data:', books/999);
    return book;
  } catch (error) {
    console.error('Failed to fetch book:', error.message);
  }
}

getBook(999);
// TODO: Wrap your requests in try...catch and log a friendly error message
async function getBook() {
  try {
    const response = await fetch("https://matthew-dean-brown.github.io/lifechoices_api/");
    console.log(response);
  } catch (error) {
    console.log("Nopidy nope nope, an error has accord");
  }
}
getBook()
// TODO: Fetch the authors and the members at the same time using Promise.all()
fetch(API_URL)
      .then(response => response.json())
      .then(response => console.log(response.authors))

fetch(API_URL)
      .then(response => response.json())
      .then(response => console.log(response.members))
  
  