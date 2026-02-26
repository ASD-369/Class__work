const quotes = [
    { text: "Будьте тем изменением, которое вы хотите увидеть в мире", author: "Махатма Ганди" },
    { text: "Жизнь - это то, что с тобой происходит, пока ты строишь планы", author: "Джон Леннон" },
    { text: "Разум - всё. Вы становитесь тем, о чем думаете", author: "Будда" },
    { text: "Единственный способ делать великие дела - любить то, что вы делаете", author: "Стив Джобс" },
    { text: "Верьте, что вы можете, и вы уже на полпути", author: "Теодор Рузвельт" },
    { text: "Успех — это способность идти от неудачи к неудаче, не теряя энтузиазма", author: "Уинстон Черчилль" },
    { text: "Жизнь измеряется не количеством вдохов, а количеством моментов, от которых захватывает дух", author: "Майя Энджелоу" },
    { text: "Начни уже сейчас жить той жизнью, какой хотел бы видеть ее в конце", author: "Марк Аврелий" },
];

let lastIndex = -1;

function getRandomQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastIndex && quotes.length > 1);
    
    lastIndex = randomIndex;
    return quotes[randomIndex];
}

function displayQuote() {
    const quote = getRandomQuote();
    document.getElementById('quote-text').textContent = `"${quote.text}"`;
    document.getElementById('quote-author').textContent = `— ${quote.author}`;
}

document.getElementById('new-quote-btn').addEventListener('click', displayQuote);