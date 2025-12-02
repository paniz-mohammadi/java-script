const secretPhrases = ["car", "box", "brush", "paper", "computer", "mat", "bullet"];

let randomItem = "";
let clickedLetters = [];
let result = "";
let mistakes = 0;

function selectRandomItem()
{
    randomItem = secretPhrases[Math.floor(Math.random()* secretPhrases.length)];
    document.getElementById("letters").addEventListener("click", buttonHandler)
    window.addEventListener("keydown", keyHandler);
    console.log(randomItem);
}

function setBlankLines()
{
    let splitedWord = randomItem.split("");
    let word = splitedWord.map(letter => (clickedLetters.indexOf(letter) >= 0 ? letter : "_"))
    result = word.join("");
    document.getElementById("clue").innerHTML = `<p>${result}</p>`;
    // console.log(word);
}

function checkVictory()
{
    if(randomItem === result)
    {
        document.getElementById("victory").querySelector("p").style.display = "block";
        document.getElementById("image").querySelector("img").src = "img/victory.png";
    }
}

function checkFail()
{
    if(mistakes === 6)
    {
        document.getElementById("gameover").querySelector("p").style.display = "block";
        document.getElementById("clue").innerHTML = `<p>Random word is: ${randomItem}</p>`;
    }
}

function updateHangmanPicture()
{
    const image = document.getElementById("image").querySelector("img");
    image.src = `img/Gallows${mistakes}.png`;
}

function letterHandler(letter)
{
    letter = letter.toLowerCase();
    clickedLetters.indexOf(letter) === -1 ? clickedLetters.push(letter) : "";
    document.getElementById(letter.toUpperCase()).className = "used";
    if(randomItem.indexOf(letter) >= 0)
    {
        setBlankLines();
        checkVictory();
    }
    else if(randomItem.indexOf(letter) === -1)
    {
        mistakes++;
        checkFail();
        updateHangmanPicture();
    }
}

function buttonHandler(event)
{
    console.log(event.target.id);
    letterHandler(event.target.id);
}

function keyHandler(event)
{
    letterHandler(event.key);
}

selectRandomItem()
setBlankLines();
