---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q169"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex84"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q169.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 493 / book p. 479)"
rubric_files: []
has_diagram: false
---

## Problem

3. Let $T : P_2 \to P_2$ be the linear operator defined by
$$T(a_0 + a_1x + a_2x^2) = a_0 + a_1(x - 1) + a_2(x - 1)^2.$$

(a) Find the matrix for $T$ relative to the standard basis $B = \{1, x, x^2\}$ for $P_2$.

(b) Verify that the matrix $[T]_B$ obtained in part (a) satisfies Formula (8) for every vector $x = a_0 + a_1x + a_2x^2$ in $P_2$.

## Hint

Compute $T$ on the basis vectors $1$, $x$ and $x^2$. Express each result in the standard basis. Formula (8) is $[T(x)]_B = [T]_B[x]_B$.

## Solution

(a) $T(1) = 1$, $T(x) = x - 1$, and $T(x^2) = (x - 1)^2 = 1 - 2x + x^2$. Hence
$$[T]_B = \begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) For $x = a_0 + a_1x + a_2x^2$, $[x]_B = (a_0, a_1, a_2)^T$ and
$$[T]_B[x]_B = \begin{bmatrix} a_0 - a_1 + a_2 \\ a_1 - 2a_2 \\ a_2 \end{bmatrix}.$$
Directly, $T(x) = a_0 + a_1x - a_1 + a_2x^2 - 2a_2x + a_2 = (a_0 - a_1 + a_2) + (a_1 - 2a_2)x + a_2x^2$, whose coordinate vector is the same. Formula (8) holds for every $x$.
