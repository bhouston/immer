# VerifyScript study of Immer

This branch adds contracts for a [VerifyScript case study](https://github.com/bhouston/verifyscript/tree/main/studies/expansion).

```sh
yarn verify
```

Expect 13 verified functions and zero diagnostics. The checks cover numeric SameValue, index classification on safe integers, runtime type predicates, cast helpers and boolean settings. The preparation script uses Node.js to erase TypeScript types in three files. It leaves function bodies intact. The source branch gives non-reassigned arrow bindings const declarations. The setting checks assume boolean fields and exclude the string class_only option.
