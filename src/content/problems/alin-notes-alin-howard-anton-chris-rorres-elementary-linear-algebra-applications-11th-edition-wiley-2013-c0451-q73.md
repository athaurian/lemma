---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q73.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

7. $T : P_2 \to P_2$, where
(a) $T(a_0 + a_1 x + a_2 x^2) = a_0 + a_1(x + 1) + a_2(x + 1)^2$
(b) $T(a_0 + a_1 x + a_2 x^2) = (a_0 + 1) + (a_1 + 1)x + (a_2 + 1)x^2$

## Hint

In (a) the formula is a composition of a shift and a change of coefficients, so check what a zero image forces. In (b) evaluate at the zero polynomial.

## Solution

(a) Linear: the map sends $p(x)$ to $p(x+1)$, and shifting the argument respects sums and scalar multiples. Expanding,
$$T(a_0 + a_1 x + a_2 x^2) = (a_0 + a_1 + a_2) + (a_1 + 2a_2)x + a_2 x^2.$$
If $T(p) = 0$, then $a_2 = 0$, then $a_1 = 0$, then $a_0 = 0$. Hence $\ker(T) = \{0\}$. Equivalently, the matrix of $T$ in the basis $\{1, x, x^2\}$ is
$$\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{bmatrix},$$
which is upper triangular with determinant $1$, hence invertible.

(b) Not linear. $T(0) = 1 + x + x^2 \ne 0$, while a linear transformation must send the zero polynomial to zero. Equivalently, $T(2p) = 2p + (1 + x + x^2) \ne 2T(p)$.
