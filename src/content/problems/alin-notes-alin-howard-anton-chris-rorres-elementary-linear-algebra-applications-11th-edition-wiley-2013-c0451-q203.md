---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex85"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q203.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 500 / book p. 486)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, find the matrix for $T$ relative to the basis $B$, and use Theorem 8.5.2 to compute the matrix for $T$ relative to the basis $B'$.

13. $T: P_1 \to P_1$ is defined by
$$T(a_0 + a_1x) = -a_0 + (a_0 + a_1)x$$
$B$ is the standard basis for $P_1$, and $B' = \{q_1, q_2\}$, where
$$q_1 = x + 1, \quad q_2 = x - 1.$$

## Hint

Compute the images of the basis vectors and express them in the chosen basis. For $B'$ use $q_1 = 1 + x$ and $q_2 = -1 + x$.

## Solution

Relative to the standard basis $B = \{1, x\}$:
$$T(1) = -1 + x \mapsto \begin{bmatrix} -1 \\ 1 \end{bmatrix}, \qquad T(x) = x \mapsto \begin{bmatrix} 0 \\ 1 \end{bmatrix},$$
so
$$[T]_B = \begin{bmatrix} -1 & 0 \\ 1 & 1 \end{bmatrix}.$$
The coordinate vectors of $B'$ in the standard basis are $[q_1]_B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$, $[q_2]_B = \begin{bmatrix} -1 \\ 1 \end{bmatrix}$, so
$$P = P_{B' \to B} = \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}, \qquad P^{-1} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}.$$
By Theorem 8.5.2,
$$[T]_{B'} = P^{-1}[T]_B P = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}\begin{bmatrix} -1 & 1 \\ 2 & 0 \end{bmatrix} = \frac{1}{2}\begin{bmatrix} 1 & 1 \\ 3 & -1 \end{bmatrix} = \begin{bmatrix} 1/2 & 1/2 \\ 3/2 & -1/2 \end{bmatrix}.$$
As a check, both matrices have trace $0$ and determinant $-1$.
