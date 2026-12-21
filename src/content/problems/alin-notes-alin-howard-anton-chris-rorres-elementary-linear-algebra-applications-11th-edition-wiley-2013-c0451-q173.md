---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q173"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q173.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

7. Let $T : P_2 \to P_2$ be the linear operator defined by $T(p(x)) = p(2x + 1)$, that is,
$$T(c_0 + c_1x + c_2x^2) = c_0 + c_1(2x + 1) + c_2(2x + 1)^2.$$

(a) Find $[T]_B$ with respect to the basis $B = \{1, x, x^2\}$.

(b) Use the three-step procedure illustrated in Example 2 to compute $T(2 - 3x + 4x^2)$.

(c) Check the result obtained in part (b) by computing $T(2 - 3x + 4x^2)$ directly.

## Hint

For (b) the three steps are: find the coordinate vector of the input, multiply it by $[T]_B$, and convert the resulting coordinate vector back to a polynomial.

## Solution

(a) $T(1) = 1$, $T(x) = 2x + 1$, $T(x^2) = (2x + 1)^2 = 1 + 4x + 4x^2$. Hence
$$[T]_B = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 4 \end{bmatrix}.$$

(b) Step 1: $[2 - 3x + 4x^2]_B = (2, -3, 4)^T$. Step 2:
$$[T]_B \begin{bmatrix} 2 \\ -3 \\ 4 \end{bmatrix} = \begin{bmatrix} 2 - 3 + 4 \\ -6 + 16 \\ 16 \end{bmatrix} = \begin{bmatrix} 3 \\ 10 \\ 16 \end{bmatrix}.$$
Step 3: the result is $3 + 10x + 16x^2$.

(c) Directly, $T(2 - 3x + 4x^2) = 2 - 3(2x + 1) + 4(2x + 1)^2 = 2 - 6x - 3 + 16x^2 + 16x + 4 = 16x^2 + 10x + 3$, in agreement with part (b).
