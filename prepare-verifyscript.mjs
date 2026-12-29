import {readFileSync, writeFileSync} from "node:fs"
import {stripTypeScriptTypes} from "node:module"

// Isolated checks read JavaScript. Erase types without executing the modules.
for (const [input, output] of [
	["src/core/immerClass.ts", "verifyscript-immerClass.js"],
	["src/immer.ts", "verifyscript-immer.js"],
	["src/utils/common.ts", "verifyscript-common.js"],
]) {
	const source = readFileSync(input, "utf8")
	writeFileSync(output, stripTypeScriptTypes(source))
}
