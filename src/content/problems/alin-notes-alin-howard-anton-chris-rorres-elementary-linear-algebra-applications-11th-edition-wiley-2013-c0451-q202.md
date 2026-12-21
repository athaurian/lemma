---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q202.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

12. $T: R^2 \to R^2$ is the shear in the $x$-direction by a positive factor $k$, $B$ is the standard basis, and $B' = \{v_1, v_2\}$, where
$$v_1 = (k, 1), \quad v_2 = (1, 0).$$

## Hint

A shear in the $x$-direction with factor $k$ sends $(x, y)$ to $(x + ky, y)$. Then $[T]_B = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ and $P = \begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix}$.

## Solution

The shear is $T(x, y) = (x + ky, y)$, so
$$[T]_B = \begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}.$$
Since $B$ is standard,
$$P = P_{B' \to B} = \begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix}, \qquad \det(P) = -1, \qquad P^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix}\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}\begin{bmatrix} k & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -k \end{bmatrix}\begin{bmatrix} 2k & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}.$$
As a check, both matrices have trace $2$ and determinant $1$.
