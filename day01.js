(function() {
    const pre = document.querySelector("pre");
    if (!pre) {
        throw new Error("No pre element found!");
        return
    }

    const text = pre.innerText.trim();
    const lines = text.split(/\r?\n/);

    let position = 50;
    let zeroHits = 0;

    for (let line of lines) {
        line = line.trim();
        if (!line) continue;

        const direction = line[0];
        const distance = parseInt(line.slice(1), 10);

        if (direction === "L") {
            position = (position - distance) % 100;
        } else {
            position = (position + distance) % 100;
        }

        if (position < 0) position += 100;

        if (position === 0) {
            zeroHits++;
        }
    }

    console.log("Zero hits::::", zeroHits);
})();