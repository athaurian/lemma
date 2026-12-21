---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

20. Consider the basis $S = \{v_1, v_2\}$ for $\mathbb{R}^2$, where $v_1 = (-2, 1)$ and $v_2 = (1, 3)$, and let $T : \mathbb{R}^2 \to \mathbb{R}^3$ be the linear transformation such that
$$T(v_1) = (-1, 2, 0) \quad \text{and} \quad T(v_2) = (0, -3, 5)$$
Find a formula for $T(x_1, x_2)$, and use that formula to find $T(2, -3)$.

## Hint

Express $(x_1, x_2)$ in the basis $S$ and apply linearity.

## Solution

Write $(x_1, x_2) = \alpha(-2,1) + \beta(1,3)$, that is
$$-2\alpha + \beta = x_1, \qquad \alpha + 3\beta = x_2.$$
The coefficient matrix has determinant $-7$, and solving gives
$$\alpha = \frac{-3x_1 + x_2}{7}, \qquad \beta = \frac{x_1 + 2x_2}{7}.$$
Then
$$T(x_1, x_2) = \alpha(-1,2,0) + \beta(0,-3,5) = \left(\frac{3x_1 - x_2}{7}, \frac{-9x_1 - 4x_2}{7}, \frac{5x_1 + 10x_2}{7}\right).$$
Finally,
$$T(2, -3) = \left(\frac{9}{7}, \frac{-6}{7}, \frac{-20}{7}\right).$$
