---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q88.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

22. Consider the basis $S = \{v_1, v_2, v_3\}$ for $\mathbb{R}^3$, where $v_1 = (1, 2, 1)$, $v_2 = (2, 9, 0)$, and $v_3 = (3, 3, 4)$, and let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be the linear transformation for which
$$T(v_1) = (1, 0), \quad T(v_2) = (-1, 1), \quad T(v_3) = (0, 1)$$
Find a formula for $T(x_1, x_2, x_3)$, and use that formula to find $T(7, 13, 7)$.

## Hint

Invert the matrix whose columns are $v_1, v_2, v_3$ to get the coordinates $\alpha, \beta, \gamma$ of $(x_1, x_2, x_3)$ in the basis, then apply linearity.

## Solution

We need $(x_1, x_2, x_3) = \alpha v_1 + \beta v_2 + \gamma v_3$. The coefficient matrix
$$V = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 9 & 3 \\ 1 & 0 & 4 \end{bmatrix}$$
has determinant $-1$, and
$$V^{-1} = \begin{bmatrix} -36 & 8 & 21 \\ 5 & -1 & -3 \\ 9 & -2 & -5 \end{bmatrix}.$$
So $\alpha = -36x_1 + 8x_2 + 21x_3$, $\beta = 5x_1 - x_2 - 3x_3$ and $\gamma = 9x_1 - 2x_2 - 5x_3$. Then
$$T(x_1, x_2, x_3) = \alpha(1,0) + \beta(-1,1) + \gamma(0,1) = (-41x_1 + 9x_2 + 24x_3, 14x_1 - 3x_2 - 8x_3).$$
Finally,
$$T(7, 13, 7) = (-2, 3).$$
