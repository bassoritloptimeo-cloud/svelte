import {directions} from "./code";
const dirLength: number = directions.length;


export function evaluation (board: number[][]) {
	let evaluation: number = 0;
	for (let i = 0; i < 8; i++) {
		for (let j = 0; j < 8; j++) {
			const cell = board[i][j];
			let factorPlayer = 0;
			if (cell) {
				const [x, y] = [j, i];
				if (cell === 1) {
					evaluation++;
					factorPlayer = 1;
				} else {
					evaluation--;
					factorPlayer = -1;
				}
				for (let key = 0; key < lengthKey; key++) {
					for (let dId = 0; i < dirLength; dId++) {
						const [dx, dy] = directions[dId];
						x += dx;
						y += dy;
						const position: number[] = [];
						while (board?.[y]?.[x]) {
							position.push(board[y][x]);
						}
						
					}
				}
			}
		}
	}
	return evaluation;
}

const keyPositions = [
	[1, -1, -1, 0],
	[1, -1, -1, -1, 0],
	[1, -1, -1, -1, -1, 0],
];
const lengthKey = keyPositions.length;
const evalsKey = [1, 2, 3];

