let myLibrary = [];

class Book {
    constructor(title, author, pages, read){
        this.title = title;
        this.author = author;
        this.pages = pages;
        
        if(read === true){
            this.read = "read";
        }

        if(read === false){
            this.read = "not read";
        }
    }
    
    id = crypto.randomUUID();

    info = () => {
        return (`${this.title} by ${this.author}, ${this.pages}, ${this.read}, ${this.id}`);
    }

    readStatus = () => {
        if(this.read === "read"){
            this.read = "not read";
        }else{
            this.read = "read";
        }
    };
}


function addBookToLibrary(book){
    myLibrary.push(book);
}
// const theHobbit = new Book("The Hobbit", "J.R.R.", 295, false);
// console.log(theHobbit.info());
// addBookToLibrary(theHobbit);
// console.log(myLibrary);
// const atomicHabbits = new Book("Atomic Habits", "James Clear", 320, true);
// addBookToLibrary(atomicHabbits);
// console.log(myLibrary);
// const subtleArt = new Book("The Subtle Art of Not Giving a F*ck", "Mark Manson", 224, true);
// addBookToLibrary(subtleArt);
// console.log(myLibrary);
// const howToWinFriends = new Book("How to Win Friends and Influence People", "Dale Carnegie", 290, true);
// addBookToLibrary(howToWinFriends);
// console.log(myLibrary);
// const deepWork = new Book("Deep Work", "Cal Newport", 300, true);
// addBookToLibrary(deepWork);
// console.log(myLibrary);

const showButton = document.getElementById("showDialog");
const favDialog = document.getElementById("favDialog");
const title = document.getElementById("title");
const author = document.getElementById("author");
const pages = document.getElementById("pages");
const confirmBtn = favDialog.querySelector("#confirmBtn");
const form = document.querySelector("form");
const cancel = document.getElementById("cancel");
const bot = document.querySelector(".bottom");
const errorTitle = document.querySelector(".errorTitle");
const errorAuthor = document.querySelector(".errorAuthor");
const errorPages = document.querySelector(".errorPages");

bot.setAttribute("style", "background-color: orange;");

// "Show the dialog" button opens the <dialog> modally
showButton.addEventListener("click", () => {
  favDialog.showModal();
});

// favDialog.addEventListener("close", (e) => {

// });

title.addEventListener("input", () => {
    errorTitle.textContent = "";
    errorTitle.setAttribute("style", "padding: 0;");
    if(title.value === ""){
        // errorTitle.textContent = "Please input a title.";
        // errorTitle.setAttribute("style", "padding: 0.3em");
        showTitleError();
    }
});

author.addEventListener("input", () => {
    errorAuthor.textContent = "";
    errorAuthor.setAttribute("style", "padding: 0;");
    if(author.value === ""){
        // errorTitle.textContent = "Please input a title.";
        // errorTitle.setAttribute("style", "padding: 0.3em");
        showAuthorError();
    }
});

pages.addEventListener("input", () => {
    errorPages.textContent = "";
    errorPages.setAttribute("style", "padding: 0;");

    if(pages.value === ""){
        // errorTitle.textContent = "Please input a title.";
        // errorTitle.setAttribute("style", "padding: 0.3em");
        showPagesError();
    }
    if(pages.value < 1  && pages.value !== ""){
        showPagesError();
    }
});

function cardDisplay() {
  const data = new FormData(form);
  let read = true;
  for (const [key, value] of data) {
    // console.log(`${entry[0]}`);
    if (value === "no") {
      read = false;
    }
  }

  const book = new Book(title.value, author.value, pages.value, read);
  addBookToLibrary(book);
  //   console.log(myLibrary);

  let card = document.createElement("div");
  card.setAttribute("class", "card");
  card.setAttribute(
    "style",
    "width: 180px; height: 250px; background-color: white; border-color: black; display: grid; grid-template-rows: 2fr 2fr 1fr 1fr 1fr 1fr",
  );
  card.setAttribute("data-id", `${book.id}`);
  let titleInfo = document.createElement("div");
  titleInfo.setAttribute("class", "title");
  titleInfo.setAttribute("style", "text-align: center;");
  titleInfo.textContent = `${book.title}`;
  card.appendChild(titleInfo);
  let authorInfo = document.createElement("div");
  authorInfo.setAttribute("class", "author");
  authorInfo.setAttribute("style", "text-align: center;");
  authorInfo.textContent = `${book.author}`;
  card.appendChild(authorInfo);
  let pagesInfo = document.createElement("div");
  pagesInfo.setAttribute("class", "pages");
  pagesInfo.setAttribute("style", "text-align: center;");
  pagesInfo.textContent = `${book.pages}`;
  card.appendChild(pagesInfo);
  let readInfo = document.createElement("div");
  readInfo.setAttribute("class", "read");
  readInfo.setAttribute("style", "text-align: center;");
  readInfo.textContent = `${book.read}`;
  card.appendChild(readInfo);
  let remove = document.createElement("button");
  remove.setAttribute("class", "remove");
  remove.textContent = "Remove";
  card.appendChild(remove);
  let add = document.createElement("button");
  add.setAttribute("class", "add");
  add.textContent = "Click to change reading status";
  card.append(add);
  add.addEventListener("click", () => {
    book.readStatus();
    console.log(myLibrary);
    readInfo.textContent = `${book.read}`;
  });
  bot.appendChild(card);
  remove.addEventListener("click", () => {
    // console.log(myLibrary);
    let newLibrary = myLibrary.filter((item) => {
      return item.id !== book.id;
    });
    myLibrary = newLibrary;
    bot.removeChild(card);
  });
}

form.addEventListener("submit", (event) => {

    if(title.validity.valueMissing){
        // errorTitle.textContent = "Please input a title.";
        // errorTitle.setAttribute("style", "padding: 0.3em");
        showTitleError();
        event.preventDefault();
    }else if(author.validity.valueMissing){
        showAuthorError();
        event.preventDefault();
    }else if (pages.validity.valueMissing){
        showPagesError();
        event.preventDefault();
    }else if (pages.validity.rangeUnderflow){
        showPagesError();
        event.preventDefault();
    }else{
        //   let book = new Book(title, author, pages, )
        cardDisplay();
            
        event.preventDefault(); 
        favDialog.close(); 
    }

});

cancel.addEventListener("click", (event) => {
    favDialog.close(); 
});

function showTitleError (){
    errorTitle.textContent = "Please input a title.";
    errorTitle.setAttribute("style", "padding: 0.3em");
}

function showAuthorError (){
    errorAuthor.textContent = "Please input an author name.";
    errorAuthor.setAttribute("style", "padding: 0.3em");
}

function showPagesError (){
    errorPages.textContent = "Please input a number of pages.";
    errorPages.setAttribute("style", "padding: 0.3em");

    if (pages.value < 1 && pages.value !== ""){
        errorPages.textContent = "Please input a number not less than 1.";
        errorPages.setAttribute("style", "padding: 0.3em");
    }
}