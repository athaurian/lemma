---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q174"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q174.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

8. Let $T : P_2 \to P_3$ be the linear transformation defined by $T(p(x)) = xp(x - 3)$, that is,
$$T(c_0 + c_1x + c_2x^2) = x\left[c_0 + c_1(x - 3) + c_2(x - 3)^2\right].$$

(a) Find $[T]_{B',B}$ relative to the bases $B = \{1, x, x^2\}$ and $B' = \{1, x, x^2, x^3\}$.

(b) Use the three-step procedure illustrated in Example 2 to compute $T(1 + x - x^2)$.

(c) Check the result obtained in part (b) by computing $T(1 + x - x^2)$ directly.

## Hint

Compute $T$ on $1$, $x$, and $x^2$ and expand. In (b) multiply $[T]_{B',B}$ by the coordinate vector of $1 + x - x^2$ in $B$.

## Solution

(a) $T(1) = x$, $T(x) = x(x - 3) = -3x + x^2$, $T(x^2) = x(x - 3)^2 = 9x - 6x^2 + x^3$. Hence
$$[T]_{B',B} = \begin{bmatrix} 0 & 0 & 0 \\ 1 & -3 & 9 \\ 0 & 1 & -6 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) Step 1: $[1 + x - x^2]_B = (1, 1, -1)^T$. Step 2:
$$[T]_{B',B}\begin{bmatrix} 1 \\ 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 - 3 - 9 \\ 1 + 6 \\ -1 \end{bmatrix} = \begin{bmatrix} 0 \\ -11 \\ 7 \\ -1 \end{bmatrix}.$$
Step 3: the result is $-11x + 7x^2 - x^3$.

(c) Directly, $T(1 + x - x^2) = x\left[1 + (x - 3) - (x - 3)^2\right] = x\left[-x^2 + 7x - 11\right] = -x^3 + 7x^2 - 11x$, in agreement with part (b).
