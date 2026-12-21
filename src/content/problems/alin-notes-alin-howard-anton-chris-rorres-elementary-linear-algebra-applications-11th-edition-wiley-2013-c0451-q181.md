---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q181.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 494 / book p. 480)"
rubric_files: []
has_diagram: false
---

## Problem

15. Let $T : P_2 \to M_{22}$ be the linear transformation defined by
$$T(p) = \begin{bmatrix} p(0) & p(1) \\ p(-1) & p(0) \end{bmatrix}$$
let $B$ be the standard basis for $M_{22}$, and let $B' = \{1, x, x^2\}$, $B'' = \{1, 1 + x, 1 + x^2\}$ be bases for $P_2$.

(a) Find $[T]_{B,B'}$ and $[T]_{B,B''}$.

(b) For the matrices obtained in part (a), compute $T(2 + 2x + x^2)$ using the three-step procedure illustrated in Example 2.

(c) Check the results obtained in part (b) by computing $T(2 + 2x + x^2)$ directly.

## Hint

The standard basis of $M_{22}$ is $E_{11}, E_{12}, E_{21}, E_{22}$, and the columns of $[T]_{B,B'}$ are the coordinate vectors of $T(1)$, $T(x)$, $T(x^2)$ in $B$. For $B''$ coordinates, write $p = c_0 + c_1(1 + x) + c_2(1 + x^2)$, so $c_1$ and $c_2$ are the $x$ and $x^2$ coefficients and $c_0$ is adjusted from the constant term.

## Solution

(a) $T(1) = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$, $T(x) = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, $T(x^2) = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Reading entries in the order $E_{11}, E_{12}, E_{21}, E_{22}$:
$$[T]_{B,B'} = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & -1 & 1 \\ 1 & 0 & 0 \end{bmatrix}.$$
For $B''$, $p = c_0 + c_1(1 + x) + c_2(1 + x^2)$ means $c_1$ is the coefficient of $x$, $c_2$ the coefficient of $x^2$, and $c_0 = p(0) - c_1 - c_2$. Applying this to each column:
$$[T]_{B,B''} = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 0 & 2 \\ 1 & 1 & 1 \end{bmatrix}.$$

(b) The coordinate vector of $2 + 2x + x^2$ in $B'$ is $(2, 2, 1)^T$, and
$$[T]_{B,B'}\begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 5 \\ 1 \\ 2 \end{bmatrix}, \quad \text{giving } T(2 + 2x + x^2) = \begin{bmatrix} 2 & 5 \\ 1 & 2 \end{bmatrix}.$$
In $B''$ the coordinates are $(-1, 2, 1)^T$, since $2 + 2x + x^2 = -1 + 2(1 + x) + 1(1 + x^2)$, and
$$[T]_{B,B''}\begin{bmatrix} -1 \\ 2 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 \\ 5 \\ 1 \\ 2 \end{bmatrix},$$
the same matrix.

(c) Directly, $p(0) = 2$, $p(1) = 5$, $p(-1) = 1$, so $T(p) = \begin{bmatrix} 2 & 5 \\ 1 & 2 \end{bmatrix}$, in agreement with part (b).
