---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q186"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 186
question_label: "Exercise 24"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 637 / book p. 616)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Determine whether the relations represented by these zero-one matrices are equivalence relations.

a) $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$

b) $\begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 0 \\ 0 & 1 & 0 & 1 \end{bmatrix}$

c) $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

The matrix of a relation has a $1$ in position $(i, j)$ exactly when $i\,R\,j$. Reflexivity is all $1$s on the diagonal, symmetry is $M = M^{T}$, and transitivity is the boolean product inequality $M \odot M \le M$.

## Solution

a) Not an equivalence relation. The diagonal is all $1$s, but the matrix is not symmetric: entry $(1, 2)$ is $1$ while entry $(2, 1)$ is $0$. It is not transitive either, since $(2, 3)$ and $(3, 1)$ are present but $(2, 1)$ is not.

b) Equivalence relation. The diagonal is all $1$s, the matrix equals its transpose, and the boolean square equals the matrix. Indeed the classes are $\{1, 3\}$ and $\{2, 4\}$: rows $1$ and $3$ are identical, rows $2$ and $4$ are identical, and composing pairs never leaves a class.

c) Equivalence relation. The diagonal is all $1$s, the matrix is symmetric, and the boolean square equals the matrix. The classes are $\{1, 2, 3\}$ and $\{4\}$.
