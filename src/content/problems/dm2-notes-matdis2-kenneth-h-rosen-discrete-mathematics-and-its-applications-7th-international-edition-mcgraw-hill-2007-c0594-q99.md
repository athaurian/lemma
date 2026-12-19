---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q99"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 99
question_label: "Exercise 8"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 4"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q95"
---

## Problem

Determine whether the relations represented by the matrices in Exercise 4 are reflexive, irreflexive, symmetric, antisymmetric, and/or transitive.

## Hint

Apply the same entrywise tests as always: diagonal for reflexivity and irreflexivity, transpose for symmetry and antisymmetry, Boolean square for transitivity.

## Solution

For a relation $R$ on $\{1, 2, 3, 4\}$ with matrix $M$:

- $R$ is reflexive when every diagonal entry is $1$
- $R$ is irreflexive when every diagonal entry is $0$
- $R$ is symmetric when $M = M^{T}$
- $R$ is antisymmetric when no mirrored off-diagonal pair is $1, 1$
- $R$ is transitive when $M^{[2]} \le M$ entrywise

a) $M = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \end{bmatrix}$. The diagonal is $1, 0, 1, 1$, so $R$ is neither reflexive nor irreflexive. Since $M = M^{T}$, $R$ is symmetric. It is not antisymmetric, for example $(1, 2)$ and $(2, 1)$ are both in $R$. It is not transitive because $(2, 1)$ and $(1, 2)$ are in $R$ while $(2, 2)$ is not. Verdict: symmetric only.

b) $M = \begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 0 & 0 & 1 \end{bmatrix}$. The diagonal is all $1$, so $R$ is reflexive and not irreflexive. It is not symmetric because the $(1, 2)$ entry is $1$ and the $(2, 1)$ entry is $0$. Every mirrored off-diagonal pair has at most one $1$, which makes $R$ antisymmetric. It is not transitive because $(1, 3)$ and $(3, 4)$ are in $R$ while $(1, 4)$ is not. Verdict: reflexive and antisymmetric.

c) $M = \begin{bmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \end{bmatrix}$. The diagonal is all $0$, so $R$ is irreflexive and not reflexive. Since $M = M^{T}$, $R$ is symmetric. It is not antisymmetric, and it is not transitive because $(1, 2)$ and $(2, 1)$ are in $R$ while $(1, 1)$ is not. Verdict: irreflexive and symmetric.
