type Direction = "left" | "right" | "up";

function move(direction: Direction) {
    console.log(d1);
}

const d1 = "left" // TS keeps literal type "left"
move(d1);

const d2 = "right" // TS widens to string
move(d2);

let d3: Direction = "up";