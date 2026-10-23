import {describe, expect, test} from "vitest";
import {displayBoard$, countBits, fromBitBoard, toAscii, toBitBoard} from "./code.ts";

function initialBoard() {
	return [
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 1, 2, 0, 0, 0],
		[0, 0, 0, 2, 1, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
		[0, 0, 0, 0, 0, 0, 0, 0],
	];
}

describe("Display board @othello", () => {
	test("initial board", () => {
		expect(displayBoard$()).toStrictEqual(initialBoard());
	});
});

describe("BitBoard @othello", () => {
	test("fromBitBoard", () => {
		expect(
			toAscii(
				fromBitBoard({
					white: 0x0000001008000000n,
					black: 0x0000000810000000n,
				}),
			),
		).toMatchInlineSnapshot(`
			"00000000
			00000000
			00000000
			00012000
			00021000
			00000000
			00000000
			00000000
			"
		`);

		expect(
			toAscii(
				fromBitBoard({
					white: 0x0000000000000001n,
					black: 0x0000000000000000n,
				}),
			),
		).toMatchInlineSnapshot(`
			"00000000
			00000000
			00000000
			00000000
			00000000
			00000000
			00000000
			00000001
			"
		`);
	});

	test("toBitBoard", () => {
		expect(toBitBoard(initialBoard())).toStrictEqual({
			white: 0x0000001008000000n,
			black: 0x0000000810000000n,
		});
	});

	test("countBits", () => {
		expect(countBits(0x0000001008000000n)).toBe(2);
	});
});
