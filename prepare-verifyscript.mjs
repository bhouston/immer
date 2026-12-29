import {readFileSync, writeFileSync} from "node:fs"
import {stripTypeScriptTypes} from "node:module"

// Isolated checks read JavaScript. Erase types without executing the module.
const source = readFileSync("src/utils/common.ts", "utf8")
writeFileSync("verifyscript-common.js", stripTypeScriptTypes(source))
