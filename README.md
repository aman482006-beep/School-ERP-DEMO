# GegoK12 foundation

This branch keeps the complete **GegoK12** application separate from the CampusOS demo on `main`.

The upstream project is included as a Git submodule at `gegok12/`, pinned to:

- Repository: https://github.com/Gego-K12/gegok12
- Upstream branch: `main`
- Pinned commit: `c7aa80c0276a8559653c4ae1976e0b07d2225d31`
- Upstream commit date: 23 December 2026
- License: MIT (see the upstream `LICENSE` file)

## Get the complete source

Clone this branch with its submodule:

```bash
git clone --recurse-submodules --branch foundation/gegok12 https://github.com/aman482006-beep/School-ERP-DEMO.git
```

If the repository has already been cloned:

```bash
git submodule update --init --recursive
```

The complete Laravel project will then be available in `gegok12/`. Read `gegok12/README.md` and `gegok12/LICENSE` before installing or modifying it. Follow the upstream project's own requirements and setup instructions.

## Why this branch uses a submodule

The earlier import contained only a handful of configuration and metadata files. It omitted core Laravel application directories and files such as `artisan`, `app/`, `bootstrap/`, `config/`, `database/`, `routes/`, `resources/`, `public/` and `tests/`, so it was not a complete or runnable application.

A pinned submodule avoids another partial copy, preserves the upstream project's history and attribution, and makes the exact upstream revision explicit. Updating the dependency should be a deliberate change to the pinned commit.

## Separation from CampusOS

This is a foundation/reference branch only. It does **not** replace, alter or merge into the static CampusOS demo on `main`. GegoK12 should be evaluated and integrated selectively; its modules should not be assumed to be compatible with CampusOS without a separate technical review.
