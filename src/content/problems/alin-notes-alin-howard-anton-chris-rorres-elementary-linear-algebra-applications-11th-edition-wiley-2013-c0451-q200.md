---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q200.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

10. $T: R^3 \to R^3$ is defined by
$$T(x_1, x_2, x_3) = (x_1 + 2x_2 - x_3,\ -x_2,\ x_1 + 7x_3)$$
$B$ is the standard basis, and $B' = \{v_1, v_2, v_3\}$, where
$$v_1 = (1, 0, 0), \quad v_2 = (1, 1, 0), \quad v_3 = (1, 1, 1).$$

## Hint

With $B$ standard, $[T]_B$ is read off from the formula, and $P = P_{B' \to B}$ has the $B'$ vectors as columns. Invert $P$ (it is lower triangular with ones on the diagonal) and compute $P^{-1}[T]_BP$.

## Solution

Since $B$ is the standard basis,
$$[T]_B = \begin{bmatrix} 1 & 2 & -1 \\ 0 & -1 & 0 \\ 1 & 0 & 7 \end{bmatrix}.$$
With $P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$ we get $P^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$ (check: $PP^{-1} = I$). First
$$[T]_B P = \begin{bmatrix} 1 & 3 & 2 \\ 0 & -1 & -1 \\ 1 & 1 & 8 \end{bmatrix},$$
then by Theorem 8.5.2
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 & 2 \\ 0 & -1 & -1 \\ 1 & 1 & 8 \end{bmatrix} = \begin{bmatrix} 1 & 4 & 3 \\ -1 & -2 & -9 \\ 1 & 1 & 8 \end{bmatrix}.$$
As a check, both matrices have trace $7$ and determinant $-8$.
