import {computed, writable} from "@amadeus-it-group/tansu";

interface Cell {
	x: number;
	y: number;
}

export type DisplayBoard = number[][];

export interface Board {
	white: bigint;
	black: bigint;
}

// ------------------------------------------
// helpers
// ------------------------------------------

export function fromBitBoard(board: Board): DisplayBoard {
	const {white, black} = board;

	const displayBoard: DisplayBoard = [];
	for (let row = 0; row < 8; row++) {
		const line: number[] = [];
		displayBoard.push(line);
		for (let col = 0; col < 8; col++) {
			// Calcul de la position du bit (0 à 63)
			// La case affichée en haut à gauche est le bit 63, celle en bas à droite le bit 0
			const bitIndex = BigInt(63 - (row * 8 + col));
			const mask = 1n << bitIndex;

			// On teste quelle couleur occupe cette case
			if ((black & mask) !== 0n) {
				line[col] = 2;
			} else if ((white & mask) !== 0n) {
				line[col] = 1;
			} else {
				line[col] = 0;
			}
		}
	}

	return displayBoard;
}

export function toBitBoard(displayBoard: DisplayBoard): Board {
	let white = 0n;
	let black = 0n;

	for (let row = 0; row < 8; row++) {
		for (let col = 0; col < 8; col++) {
			const bitIndex = BigInt(63 - (row * 8 + col));
			const mask = 1n << bitIndex;
			const value = displayBoard[row][col];

			if (value === 1) {
				white |= mask;
			} else if (value === 2) {
				black |= mask;
			}
		}
	}

	return {white, black};
}

export function toAscii(displayBoard: DisplayBoard): string {
	let str = "";
	for (const line of displayBoard) {
		for (const value of line) {
			str += value;
		}
		str += "\n";
	}

	return str;
}

export function countBits(n: bigint) {  
    let count = 0;  
    while (n !== 0n) {  
        n &= n - 1n; // Supprime le bit '1' le plus à droite  
        count++;  
    }  
    return count;  
}

function createBoard({white, black}: {white: Cell[]; black: Cell[]}) {
	const board: DisplayBoard = [
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
	];

	for (const {x, y} of white) {
		board[y][x] = 1;
	}
	for (const {x, y} of black) {
		board[y][x] = 2;
	}

	return board;
}

// ------------------------------------------
// writable
// ------------------------------------------

export const board$ = writable(<Board>{
	white: 0x0000001008000000n,
	black: 0x0000000810000000n,
});


// ------------------------------------------
// computed
// ------------------------------------------
export const displayBoard$ = computed(() => fromBitBoard(board$()));

// ------------------------------------------
// API
// ------------------------------------------

export function canMove() {}

export function playableCells() {}

export function reversedPanws() {}
