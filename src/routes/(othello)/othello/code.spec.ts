import {describe, expect, test} from "vitest";
import {board$, fromBitBoard, toAscii, toBitBoard} from "./code.ts";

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

describe("Board @othello", () => {
	test("initial board", () => {
		expect(board$()).toStrictEqual(initialBoard());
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
});
