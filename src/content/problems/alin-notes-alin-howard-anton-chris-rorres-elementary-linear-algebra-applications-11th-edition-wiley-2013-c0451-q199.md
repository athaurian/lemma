---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q199.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

9. $T: R^3 \to R^3$ is defined by
$$T(x_1, x_2, x_3) = (-2x_1 - x_2,\ x_1 + x_3,\ x_2)$$
$B$ is the standard basis, and $B' = \{v_1, v_2, v_3\}$, where
$$v_1 = (-2, 1, 0), \quad v_2 = (-1, 0, 1), \quad v_3 = (0, 1, 0).$$

## Hint

With $B$ standard, $[T]_B$ is read off directly from the formula, and $P = P_{B' \to B}$ has the $B'$ vectors as columns. Then $[T]_{B'} = P^{-1}[T]_BP$.

## Solution

Since $B$ is the standard basis,
$$[T]_B = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$
The transition matrix is
$$P = P_{B' \to B} = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix},$$
which happens to equal $[T]_B$. By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = P^{-1} P P = P = \begin{bmatrix} -2 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}.$$
As a check, $P^{-1} = \begin{bmatrix} -1/2 & 0 & -1/2 \\ 0 & 0 & 1 \\ 1/2 & 1 & 1/2 \end{bmatrix}$ and direct multiplication gives the same matrix.
