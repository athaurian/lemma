---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q168"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q168.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

2. Let $T : P_2 \to P_1$ be the linear transformation defined by
$$T(a_0 + a_1x + a_2x^2) = (a_0 + a_1) - (2a_1 + 3a_2)x.$$

(a) Find the matrix for $T$ relative to the standard bases $B = \{1, x, x^2\}$ and $B' = \{1, x\}$ for $P_2$ and $P_1$.

(b) Verify that the matrix $[T]_{B',B}$ obtained in part (a) satisfies Formula (5) for every vector $x = c_0 + c_1x + c_2x^2$ in $P_2$.

## Hint

Compute $T$ on each standard basis vector of $P_2$ and read off coordinates in $B' = \{1, x\}$. Formula (5) is $[T(x)]_{B'} = [T]_{B',B}[x]_B$.

## Solution

(a) $T(1) = 1$, $T(x) = 1 - 2x$, $T(x^2) = -3x$. Hence
$$[T]_{B',B} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & -2 & -3 \end{bmatrix}.$$

(b) For $x = c_0 + c_1x + c_2x^2$, $[x]_B = (c_0, c_1, c_2)^T$ and
$$[T]_{B',B}[x]_B = \begin{bmatrix} c_0 + c_1 \\ -2c_1 - 3c_2 \end{bmatrix}.$$
Directly, $T(x) = (c_0 + c_1) - (2c_1 + 3c_2)x$, whose coordinate vector in $B'$ is exactly $\begin{bmatrix} c_0 + c_1 \\ -2c_1 - 3c_2 \end{bmatrix}$. The two sides agree for all $c_0, c_1, c_2$.
