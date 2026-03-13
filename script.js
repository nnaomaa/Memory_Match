const photos = [
  ['p1.jpg', 'p2.jpg', 'p6.jpg'],
  ['p4.jpg', 'p5.jpg', 'p1.jpg'],
  ['p3.jpg', 'p2.jpg', 'p4.jpg'],
  ['p3.jpg', 'p6.jpg', 'p5.jpg']
];

let firstCell = null, firstRow = -1, firstCol = -1;
let matches = 0, attempts = 0, showPicture = false;

function playGame() {
  // 2. Use backticks for HTML strings
  let html = '<table>';
  for (let i = 0; i < photos.length; i++) {
    html += '<tr>';
    for (let j = 0; j < photos[i].length; j++) {
      // 3. Wrap onclick arguments in quotes properly
      html += `<td onclick="cellClicked(this, ${i}, ${j})">?</td>`;
    }
    html += '</tr>';
  }
  html += '</table>';

  // 4. Element IDs must be strings
  document.getElementById('grid').innerHTML = html;
  
  // Reset game state
  firstCell = null; 
  firstRow = -1; 
  firstCol = -1;
  matches = 0; 
  attempts = 0; 
  showPicture = false;
  
  displayStats();
  document.getElementById('message').innerHTML = "Find the matches!";
}

function cellClicked(cell, row, col) {
  if (showPicture || cell.innerHTML !== '?') 
    return;

  cell.innerHTML = `<img src="${photos[row][col]}" width="100" height="100">`;

  if (firstRow === -1) {
    firstCell = cell;
    firstRow = row;
    firstCol = col;
    document.getElementById('message').innerHTML = "";
  } else {
    attempts++;
    showPicture = true;

    if (photos[firstRow][firstCol] === photos[row][col]) {
      matches++;
      document.getElementById('message').innerHTML = "Match Found ✅";
      reset();
    } else {
      document.getElementById('message').innerHTML = "Try Again ❌";
      
      setTimeout(() => {
        firstCell.innerHTML = "?";
        cell.innerHTML = "?";
        reset();
      }, 1000);
    }
    displayStats();
  }
}

function reset() {
  firstCell = null;
  firstRow = -1;
  firstCol = -1;
  showPicture = false;
}

function displayStats() {
  document.getElementById('stats').innerHTML = `Matches: ${matches} | Attempts: ${attempts}`;
}















/* <style>
    .grid table { border-collapse: collapse; }
    .grid td {
        width: 100px;
        height: 100px;
        border: 2px solid #333;
        text-align: center;
        font-size: 30px;
        cursor: pointer;
        background-color: #eee;
    }
    .grid td img { display: block; margin: auto; }
</style>
</head>
<body>

<h1>Memory Game - NFL Hall of Fame</h1>
<button id="play-btn" onclick="playGame()">Play Game</button>
<p id="message" style="font-size: 18px; color:blue; min-height:24px;"></p>
<p id="stats" style="font-size: 18px; color: green; min-height: 24px;"></p>
<div id="grid" class="grid"></div>

<script>
    // Note: To make this a real memory game, this array should contain pairs 
    // and be shuffled. Currently, it just checks against the static array.
    const photos = [
        ["p1.jpg", "p2.jpg", "p6.jpg"],
        ["p4.jpg", "p5.jpg", "p1.jpg"],
        ["p3.jpg", "p2.jpg", "p4.jpg"],
        ["p3.jpg", "p6.jpg", "p5.jpg"]
    ];

    let firstCell = null;
    let firstRow = -1;
    let firstCol = -1;
    let matches = 0;
    let attempts = 0;
    let lockBoard = false; // Prevents clicking more than 2 cards

    function playGame() {
        let html = "<table>";
        for (let i = 0; i < photos.length; i++) {
            html += "<tr>";
            for (let j = 0; j < photos[i].length; j++) {
                // Use a standard back image or "?"
                html += `<td onclick="cellClicked(this, ${i}, ${j})">?</td>`;
            }
            html += "</tr>";
        }
        html += "</table>";
        document.getElementById("grid").innerHTML = html;
        firstCell = null;
        firstRow = -1;
        firstCol = -1;
        matches = 0;
        attempts = 0;
        lockBoard = false;
        displayStats();
        document.getElementById("message").innerHTML = "Find the matches!";
    }

    function cellClicked(cell, row, col) {
        // Ignore clicks if board is locked or cell is already revealed
        if (lockBoard || cell.innerHTML !== "?") return;

        // Show the 2nd image immediately
        cell.innerHTML = `<img src="${photos[row][col]}" width="100" height="100">`;

        if (firstRow === -1) {
            // First card clicked
            firstCell = cell;
            firstRow = row;
            firstCol = col;
            document.getElementById("message").innerHTML = "";
        } else {
            // Second card clicked
            attempts++;
            lockBoard = true; // Stop clicking until check is done

            // Check if it's a match
            if (photos[firstRow][firstCol] === photos[row][col]) {
                matches++;
                document.getElementById("message").innerHTML = "Match Found ✅";
                resetTurn();
            } else {
                document.getElementById("message").innerHTML = "Try Again ❌";
                // Wait 1 second before flipping back
                setTimeout(() => {
                    firstCell.innerHTML = "?";
                    cell.innerHTML = "?";
                    resetTurn();
                }, 1000);
            }
            displayStats();
        }
    }

    function resetTurn() {
        firstCell = null;
        firstRow = -1;
        firstCol = -1;
        lockBoard = false;
    }

    function displayStats() {
        document.getElementById("stats").innerHTML = `Matches: ${matches} | Attempts: ${attempts}`;
    }
</script>

</body>
</html> */