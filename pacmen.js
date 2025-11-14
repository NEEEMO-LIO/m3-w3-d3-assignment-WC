const pacMen = []; // This array holds all the pacmen
let gameStarted = false; //to mark the game has started or not

// This function returns an object with random values
function setToRandom(scale) {
  return {
    x: Math.random() * scale,
    y: Math.random() * scale,
  };
}

// Factory to make a PacMan at a random position with random velocity
function makePac() {
  // returns an object with random values scaled {x: 33, y: 21}
  let velocity = setToRandom(10); // {x:?, y:?}
  let position = setToRandom(200);

  let direction = velocity.x >= 0 ? 1 : -1;

  // Add image to div id = game
  let game = document.getElementById('game');
  let newimg = document.createElement('img');
  newimg.style.position = 'absolute';
  newimg.src = './images/PacMan1.png';
  newimg.width = 100;

  // TODO: set position here
  newimg.style.left = position.x + 'px';
  newimg.style.top = position.y + 'px';

  // TODO add new Child image to game
  game.appendChild(newimg);

  // return details in an object
  return {
    position,
    velocity,
    newimg,
    direction,      
    mouthOpen: true, 
    frame: 0,        
  };
}

function update() {
  // loop over pacmen array and move each one and move image in DOM
  pacMen.forEach((item) => {
    checkCollisions(item);
    item.position.x += item.velocity.x;
    item.position.y += item.velocity.y;

    item.newimg.style.left = item.position.x + 'px';
    item.newimg.style.top = item.position.y + 'px';

    item.frame++; //mouth

    if (item.frame % 5 === 0) {
      item.mouthOpen = !item.mouthOpen;
    }

    let imgIndex;
    if (item.direction === 1) {
      
      imgIndex = item.mouthOpen ? 1 : 2;
    } else {
     
      imgIndex = item.mouthOpen ? 3 : 4;
    }
    item.newimg.src = `./images/PacMan${imgIndex}.png`;

  });
  setTimeout(update, 20);
}

function checkCollisions(item) {
  // TODO: detect collision with all walls and make pacman bounce
  const width = window.innerWidth;
  const height = window.innerHeight;

  // LEFT RIGHT
  if (
    item.position.x + item.velocity.x + item.newimg.width > width ||
    item.position.x + item.velocity.x < 0
  ) {
    item.velocity.x = -item.velocity.x; // Herizatal
    item.direction *= -1;
  }

 // TOP BOTTOM
 if (
  item.position.y + item.velocity.y + item.newimg.height > height ||
  item.position.y + item.velocity.y < 0
  ) {
  item.velocity.y = -item.velocity.y; // Vertical
  }
}

function startGame() {
  if (!gameStarted) {   // only use update once it has not started
    gameStarted = true;
    update();
  }
}

function makeOne() {
  pacMen.push(makePac()); // add a new PacMan
}

//don't change this line
if (typeof module !== 'undefined') {
  module.exports = { checkCollisions, update, pacMen };
}
