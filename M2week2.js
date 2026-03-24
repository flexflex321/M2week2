const books = [
    { title: "Book One", author: "Author A", year: 2020, rating: 4.7 },
    { title: "Book Two", author: "Author B", year: 2018, rating: 4.2 },
    { title: "Book Three", author: "Author C", year: 2021, rating: 4.8 },
    { title: "Book Four", author: "Author D", year: 2019, rating: 3.9 },
    { title: "Book Five", author: "Author E", year: 2022, rating: 4.6 }
];
function showBooks() {
    const titles = books.map(book => book.title);
    const highRated = books.filter(book => book.rating >= 4.5);
    document.getElementById("task1Output").innerHTML =
        "Titles: " + titles.join(", ") + "<br><br>" +
        "High Rated: " + highRated.map(b => b.title).join(", ");
}
const calculate = (numbers = []) => {
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const max = Math.max(...numbers);
    const [first, ...rest] = numbers;
    const last = numbers[numbers.length - 1];
    return { sum, max, first, last };
};
function runCalculate() {
    const result = calculate([10, 5, 8, 20, 3]);
    document.getElementById("task2Output").innerHTML =
        "Sum: " + result.sum + "<br>" +
        "Max: " + result.max + "<br>" +
        "First: " + result.first + "<br>"+
        "Last: " + result.last;
}