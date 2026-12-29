# VerifyScript study of Immer

This branch adds contracts to the source for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion). Run the following commands from the project root with the VerifyScript CLI on your path.

```sh
node prepare-verifyscript.mjs
vsc check --isolated verifyscript-common.js
```

Expect 2 verified functions and zero diagnostics. The checks cover SameValue comparison on binary64 numbers and index classification on safe integers. The preparation step uses Node.js to erase TypeScript syntax from the annotated module. It leaves function bodies intact. The proofs exclude proxies and mutation tracking.
