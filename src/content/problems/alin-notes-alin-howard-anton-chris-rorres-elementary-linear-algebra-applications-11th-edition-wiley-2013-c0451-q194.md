---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q194.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

4. Let $T: R^2 \to R^2$ be a linear operator, and let $B$ and $B'$ be bases for $R^2$ for which
$$[T]_B = \begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix} \quad \text{and} \quad P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$
Find the matrix for $T$ relative to the basis $B'$.

## Hint

Here the transition matrix is already $P = P_{B' \to B}$, so Theorem 8.5.2 reads $[T]_{B'} = P^{-1}[T]_B P$.

## Solution

With $P = P_{B' \to B} = \begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}$ we have $\det(P) = -9$ and
$$P^{-1} = -\frac{1}{9}\begin{bmatrix} -1 & -5 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1/9 & 5/9 \\ 1/9 & -4/9 \end{bmatrix}\begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix}.$$
First $\begin{bmatrix} 3 & 2 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} 4 & 5 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 14 & 13 \\ -3 & -6 \end{bmatrix}$, hence
$$[T]_{B'} = \frac{1}{9}\begin{bmatrix} 1 & 5 \\ 1 & -4 \end{bmatrix}\begin{bmatrix} 14 & 13 \\ -3 & -6 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} -1 & -17 \\ 26 & 37 \end{bmatrix} = \begin{bmatrix} -1/9 & -17/9 \\ 26/9 & 37/9 \end{bmatrix}.$$
As a check, the trace is $4$ and the determinant is $5$, matching $[T]_B$.
