const refreshInterval = 1000;
const requestTimeout = 5000;

const fetchData = async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), requestTimeout);
    try {
        const response = await fetch('https://api.shealsgames.com/top3', {signal: controller.signal});
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (!Array.isArray(data) || !data.slice(0, 3).every(word => typeof word === 'string')) {
            throw new Error('Invalid leaderboard response');
        }
        displayData(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    } finally {
        clearTimeout(timeout);
    }
};

const displayData = (data) => {
    const wordListElement = document.getElementById('word-list');
    const top3Words = data.slice(0, 3);
    const existingWords = Array.from(wordListElement.children).map(li => li.textContent);

    wordListElement.replaceChildren();

    top3Words.forEach(word => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = word;

        if (!existingWords.includes(word)) {
            span.classList.add('animation');
        }

        li.appendChild(span);
        wordListElement.appendChild(li);
    });
};

const pollData = async () => {
    await fetchData();
    setTimeout(pollData, refreshInterval);
};

pollData();
