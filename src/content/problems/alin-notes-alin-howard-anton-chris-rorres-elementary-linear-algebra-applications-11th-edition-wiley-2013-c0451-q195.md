---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q195.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

5. Let $T: R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which
$$[T]_{B'} = \begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B \to B'} = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}.$$
Find the matrix for $T$ relative to the basis $B$.

## Hint

Use $[T]_{B'} = P^{-1}[T]_B P$ with $P = P_{B' \to B} = (P_{B \to B'})^{-1}$ and solve for $[T]_B = P[T]_{B'}P^{-1}$.

## Solution

Let $Q = P_{B \to B'} = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}$, so $Q^{-1} = \begin{bmatrix} 1 & -2 \\ -1 & 3 \end{bmatrix}$ and $P = P_{B' \to B} = Q^{-1}$. From $[T]_{B'} = Q^{-1}[T]_B Q$,
$$[T]_B = Q\,[T]_{B'}\,Q^{-1} = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ -1 & 3 \end{bmatrix}.$$
Now $\begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ -1 & 3 \end{bmatrix} = \begin{bmatrix} 2 & -4 \\ 0 & 1 \end{bmatrix}$, so
$$[T]_B = \begin{bmatrix} 3 & 2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & -4 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 6 & -10 \\ 2 & -3 \end{bmatrix}.$$
As a check, the trace is $3$ and the determinant is $2$, matching $[T]_{B'}$.
