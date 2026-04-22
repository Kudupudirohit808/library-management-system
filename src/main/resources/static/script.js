function loadBooks() {
    fetch("http://localhost:8080/books")
        .then(response => response.json())
        .then(data => {
            let output = "";
            data.forEach(book => {
                output += `<p>${book.book_name} - ${book.author?.author_name}</p>`;
            });
            document.getElementById("books").innerHTML = output;
        })
        .catch(error => console.log(error));
}