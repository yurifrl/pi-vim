# Vim

Modal Vim editor for omp: normal, insert, visual, and replace modes; motions, operators, text objects, registers, search, and dot-repeat.

## Install

```bash
omp plugin install vim@fbr
```

For local development from the DotFiles submodule:

```bash
omp plugin link ~/DotFiles/home/.omp/marketplaces/omp-marketplace/plugins/vim
```

Start a new omp session after editing the extension module.

## Usage

The plugin replaces omp's composer with a modal editor:

- `i`, `a`, `I`, `A`, `o`, `O` enter Insert mode.
- `v`, `V` enter characterwise or linewise Visual mode.
- Motions: `h`, `j`, `k`, `l`, `w`, `b`, `e`, `0`, `$`, `gg`, `G`.
- Operators: `d`, `c`, `y`, `p`.
- Text objects: `iw`, `aw`, `i"`, `a(`, and related pairs.
- Search: `/`, `?`, `n`, `N`.
- Repeat: `.`.

Derived from [pi-vim](https://github.com/burneikis/pi-vim), adapted for OMP's editor API.
