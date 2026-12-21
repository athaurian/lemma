---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q196.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

6. Let $T: R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which
$$[T]_{B'} = \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$
Find the matrix for $T$ relative to the basis $B$.

## Hint

With $P = P_{B' \to B}$ the relation is $[T]_{B'} = P[T]_B P^{-1}$, so $[T]_B = P^{-1}[T]_{B'}P$.

## Solution

Here $P = P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}$ with $\det(P) = -9$, so
$$P^{-1} = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}.$$
Since $[T]_{B'} = P[T]_B P^{-1}$ (Theorem 8.5.2),
$$[T]_B = P^{-1}[T]_{B'}P = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}\begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$
First $\begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 14 & 13 \\ -3 & -6 \end{bmatrix}$, hence
$$[T]_B = \frac{1}{9}\begin{bmatrix} 1 & 5 \\ 1 & -4 \end{bmatrix}\begin{bmatrix} 14 & 13 \\ -3 & -6 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} -1 & -17 \\ 26 & 37 \end{bmatrix} = \begin{bmatrix} -1/9 & -17/9 \\ 26/9 & 37/9 \end{bmatrix}.$$
As a check, the trace is $4$ and the determinant is $5$, matching $[T]_{B'}$.
