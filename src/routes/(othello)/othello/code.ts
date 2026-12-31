import {batch, computed, writable} from "@amadeus-it-group/tansu";

interface Cell {
	x: number;
	y: number;
}

export type Board = number[][];
type Direction = [number, number];
type Move = [number, number];
export type MoveMemory = {
	x: number | undefined;
	y: number | undefined;
};

// ------------------------------------------
// helpers
// ------------------------------------------

export const letters = ["A", "	B", "C", "D", "E", "F", "G", "H"];
function createBoard({white, black}: {white: Cell[]; black: Cell[]}) {
	const board: Board = [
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
		board[y][x] = -1;
	}

	return board;
}

export const directions: Direction[] = [
	[-1, -1],
	[-1, 0],
	[-1, 1],
	[0, -1],
	[0, 1],
	[1, -1],
	[1, 0],
	[1, 1],
];

let cursor = 0;
// ------------------------------------------
// writable
// ------------------------------------------

/**
 * Board state store.
 *
 * Holds the game board as a two-dimensional array where:
 * - 0 represents an empty cell
 * - 1 represents a white pawn
 * - -1 represents a black pawn
 *
 * Initially populated with four pawns in the center of the board, arranged in a diamond pattern.
 */
export const board$ = writable(
	createBoard({
		white: [
			{x: 3, y: 3},
			{x: 4, y: 4},
		],
		black: [
			{x: 3, y: 4},
			{x: 4, y: 3},
		],
	}),
);

export const trait$ = writable(-1);
export const moves$ = writable(<MoveMemory[]>[]);
export const inMoveVariation$ = writable(<boolean>true);

// ------------------------------------------
// computed
// ------------------------------------------

/**
 * Current game state store.
 *
 * Tracks the complete game state including:
 * - `trait`: The current player's orientation (-1 for black, 1 for white)
 * - `nbWhite`: Number of white pawns on the board
 * - `nbBlack`: Number of black pawns on the board
 *
 * Computed from `board$` and `trait$` stores.
 */
export const movesLetters$ = computed(() => {
	const moves = moves$();
	const movesDisplay = [];
	for (const move of moves) {
		if (move.x !== undefined) {
			movesDisplay.push(`${letters[move.x]}${move.y! + 1}`);
		} else {
			movesDisplay.push("X");
		}
	}
	/*
	if (!(movesDisplay.length % 2)) {
		movesDisplay.push("");
	}
	*/
	console.log("movesDisplay", movesDisplay, moves);
	return movesDisplay;
});

/**
 * Computed store for grouped move letters.
 *
 * Groups consecutive move letters into pairs from `movesLetterPairs$` for side-by-side display.
 * Each pair represents two adjacent moves in the game history.
 * Returns an array of [move1, move2] tuples, where each element is a letter string.
 */
export const movesLetterPairs$ = computed(() => {
	const movesLetters = movesLetters$();
	const length = movesLetters.length;
	const array = [];
	for (let i = 0; i < length; i += 2) {
		array.push([movesLetters[i], movesLetters[i + 1]]);
	}
	return array;
});

export const state$ = computed(() => {
	const board = board$();
	const trait = trait$();
	const movesLetterPairs = movesLetterPairs$();
	let nbWhite = 0;
	let nbBlack = 0;
	for (const line of board) {
		for (const cell of line) {
			if (cell) {
				if (cell === 1) {
					nbWhite++;
				} else {
					nbBlack++;
				}
			}
		}
	}
	return {trait, nbWhite, nbBlack, movesLetterPairs};
});

export const playableCells$ = computed(() => {
	const board = board$();
	const trait = trait$();
	return playableCells(board, trait);
});

export const playableCellsStr$ = computed(() => {
	const cellsStr = [];
	for (const playableCell of playableCells$()) {
		cellsStr.push(playableCell.join(""));
	}
	return cellsStr.join(",");
});

// ------------------------------------------
// API
// ------------------------------------------

export function returnedPawns(
	board: Board,
	trait: number,
	initialCell: Move,
	direction: Direction,
) {
	const returnedCells: Move[] = [];
	const opponent = trait * -1;
	const [dy, dx] = direction;

	let x = initialCell[1] + dx;
	let y = initialCell[0] + dy;
	while (board[y]?.[x] === opponent) {
		returnedCells.push([y, x]);
		x += dx;
		y += dy;
	}

	return board[y]?.[x] === trait ? returnedCells : [];
}

export function canMove(board: Board, trait: number, move: Move): boolean {
	if (!board[move[0]][move[1]]) {
		for (const direction of directions) {
			if (returnedPawns(board, trait, move, direction).length) {
				return true;
			}
		}
	}
	return false;
}

export function playableCells(board: Board, trait: number) {
	const returnedCells = [];
	for (let i = 0; i < 8; i++) {
		for (let j = 0; j < 8; j++) {
			const cell: Move = [i, j];
			if (canMove(board, trait, cell)) {
				returnedCells.push(cell);
			}
		}
	}
	return returnedCells;
}

export function reversedPanws(board: Board, trait: number, initialCell: Move): Board {
	const reverseBoard: Board = structuredClone(board);
	for (const direction of directions) {
		const toReturn = returnedPawns(board, trait, initialCell, direction);
		for (const cell of toReturn) {
			reverseBoard[cell[0]][cell[1]] = trait;
		}
	}

	return reverseBoard;
}

export function playMove(board: Board, trait: number, move: Move) {
	const newBoard = structuredClone(board);
	newBoard[move[0]][move[1]] = trait;
	for (const direction of directions) {
		const toReturns = returnedPawns(newBoard, trait, move, direction);
		for (const toReturn of toReturns) {
			newBoard[toReturn[0]][toReturn[1]] = trait;
		}
	}
	console.log("trait", trait);
	return newBoard;
}

function playMoves(moves: MoveMemory[], board: Board, trait: number, id: number) {
	for (let i = 0; i < moves.length && i <= id; i++) {
		const move = moves[i];
		console.log("move", move);
		if (move) {
			if (move.x !== undefined && move.y !== undefined) {
				board = playMove(board, trait, [move.y, move.x]);
			}
		}
		trait *= -1;
	}
	return {trait, board};
}

// ------------------------------------------
// Actions
// ------------------------------------------

export function onCellClick(y: number, x: number) {
	batch(() => {
		board$.set(playMove(board$(), trait$(), [y, x]));
		const moves = moves$();
		let inMoveVariation = inMoveVariation$();
		const variationMove = moves?.[cursor + 1];
		if (playableCells$().length) {
			if (
				!(inMoveVariation && variationMove?.x === x && variationMove?.y === y) &&
				variationMove !== undefined
			) {
				inMoveVariation = false;
			}
			trait$.update((trait) => trait * -1);
			console.log("inMoveVariation", inMoveVariation);
			console.log("cursor", cursor);
			if (inMoveVariation && variationMove === undefined) {
				moves.push({x, y});
			}
		} else if (inMoveVariation && variationMove === undefined) {
			console.warn("Not move possible");
			moves.push({x: undefined, y: undefined});
		}
		cursor++;
		inMoveVariation$.set(inMoveVariation);
		moves$.set(moves);
		console.log("state", state$().trait, state$().nbWhite, state$().nbBlack);
	});
}

export function onMoveClick(id: number) {
	console.warn("id", id);
	batch(() => {
		cursor = id;
		const board = createBoard({
			white: [
				{x: 3, y: 3},
				{x: 4, y: 4},
			],
			black: [
				{x: 3, y: 4},
				{x: 4, y: 3},
			],
		});
		const trait = -1;
		const moves = moves$();
		const info = playMoves(moves, board, trait, id);
		console.log("cursor", cursor);
		inMoveVariation$.set(true);
		board$.set(info.board);
		trait$.set(info.trait);
	});
}

export function onKeyDown(event: KeyboardEvent) {
	const key = event.key;
	if (key === "ArrowUp") {
		onMoveClick(-1);
	} else if (key === "ArrowDown") {
		console.log("moves$().length - 1", moves$().length - 1);
		onMoveClick(moves$().length - 1);
	} else if (key === "ArrowRight") {
		onMoveClick(cursor + 1);
	} else if (key === "ArrowLeft") {
		onMoveClick(cursor - 1);
	}
}

export const column$ = writable<number>(0);
export const row$ = writable<number>(0);

export function onRightClick(
	event: MouseEvent,
	menu: HTMLElement | undefined,
	rowIndex: number,
	columnIndex: number,
) {
	event.preventDefault();
	menu?.showPopover({source: event.currentTarget as HTMLElement});
	column$.set(columnIndex);
	row$.set(rowIndex);
	console.log("clickID", column$(), row$());
	console.log("state", state$());
}

export function supprClick(id: number) {
	const moves = moves$();
	moves$.set(moves.slice(0, id + 1));
}
