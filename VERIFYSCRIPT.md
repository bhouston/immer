# VerifyScript study of Immer

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion).

```sh
yarn verify
```

Expect 13 verified functions and zero diagnostics. The checks cover numeric SameValue, index classification on safe integers, runtime type predicates, cast helpers and boolean settings. The isolated check uses Node.js 22.13 or later to erase TypeScript syntax in memory. Its proofs rely on the JSDoc declarations. The source branch gives non-reassigned arrow bindings const declarations. The setting checks assume boolean fields and exclude the string class_only option.
