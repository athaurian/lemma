---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q98"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 98
question_label: "Exercise 7"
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
    label: "Exercise 3"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q94"
---

## Problem

Determine whether the relations represented by the matrices in Exercise 3 are reflexive, irreflexive, symmetric, antisymmetric, and/or transitive.

## Hint

Check the diagonal for reflexivity and irreflexivity, compare the matrix with its transpose for symmetry and antisymmetry, and compare the Boolean square with the matrix for transitivity.

## Solution

For a relation $R$ on $\{1, 2, 3\}$ with matrix $M$: $R$ is reflexive iff every diagonal entry is $1$, irreflexive iff every diagonal entry is $0$, symmetric iff $M = M^{T}$, antisymmetric iff no off-diagonal entries $(i, j)$ and $(j, i)$ are both $1$, and transitive iff $M^{[2]} \le M$ entrywise, where $M^{[2]} = M \odot M$.

a) $M = \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$. The diagonal is $1, 1, 1$, so $R$ is reflexive and not irreflexive. Since $M = M^{T}$, $R$ is symmetric. It is not antisymmetric because $(1, 3)$ and $(3, 1)$ both belong to $R$. The Boolean square equals $M$, so $R$ is transitive. Verdict: reflexive, symmetric, and transitive.

b) $M = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix}$. The diagonal is $0, 1, 0$, so $R$ is neither reflexive nor irreflexive. The $(1, 2)$ entry is $1$ while the $(2, 1)$ entry is $0$, so $R$ is not symmetric. No off-diagonal mirrored pair is both $1$, so $R$ is antisymmetric. Here $R = \{(1, 2), (2, 2), (3, 2)\}$, and composing any two of its pairs stays inside $R$, so $R$ is transitive. Verdict: antisymmetric and transitive.

c) $M = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 1 \end{bmatrix}$. The diagonal is $1, 0, 1$, so $R$ is neither reflexive nor irreflexive. Since $M = M^{T}$, $R$ is symmetric. It is not antisymmetric because $(1, 2)$ and $(2, 1)$ both belong to $R$. It is not transitive because $(2, 1)$ and $(1, 2)$ belong to $R$ while $(2, 2)$ does not. Verdict: symmetric only.
