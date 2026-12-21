---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q123.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 479 / book p. 465)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1 : \mathbb{R}^2 \to \mathbb{R}^2$ and $T_2 : \mathbb{R}^2 \to \mathbb{R}^2$ be the linear operators given by the formulas
$$T_1(x, y) = (x + y, x - y) \quad \text{and} \quad T_2(x, y) = (2x + y, x - 2y).$$

(a) Show that $T_1$ and $T_2$ are one-to-one.

(b) Find formulas for $T_1^{-1}(x, y)$, $T_2^{-1}(x, y)$, $(T_2 \circ T_1)^{-1}(x, y)$.

(c) Verify that $(T_2 \circ T_1)^{-1} = T_1^{-1} \circ T_2^{-1}$.

## Hint

Both operators are one-to-one when their standard matrices have nonzero determinant. For the inverses, solve the two linear equations, or invert the $2 \times 2$ matrices.

## Solution

(a) The standard matrices are $A_1 = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ and $A_2 = \begin{bmatrix} 2 & 1 \\ 1 & -2 \end{bmatrix}$ with $\det A_1 = -2 \ne 0$ and $\det A_2 = -5 \ne 0$. Invertible matrices mean one-to-one operators.

(b) Inverting each matrix,
$$T_1^{-1}(x, y) = \left(\frac{x + y}{2}, \frac{x - y}{2}\right), \qquad T_2^{-1}(x, y) = \left(\frac{2x + y}{5}, \frac{x - 2y}{5}\right).$$
Also $T_2(T_1(x, y)) = T_2(x + y, x - y) = (3x + y, -x + 3y)$, whose matrix $\begin{bmatrix} 3 & 1 \\ -1 & 3 \end{bmatrix}$ has inverse $\frac{1}{10}\begin{bmatrix} 3 & -1 \\ 1 & 3 \end{bmatrix}$, so
$$(T_2 \circ T_1)^{-1}(x, y) = \left(\frac{3x - y}{10}, \frac{x + 3y}{10}\right).$$

(c) $T_1^{-1}(T_2^{-1}(x, y)) = T_1^{-1}\left(\frac{2x + y}{5}, \frac{x - 2y}{5}\right) = \left(\frac{(2x + y) + (x - 2y)}{10}, \frac{(2x + y) - (x - 2y)}{10}\right) = \left(\frac{3x - y}{10}, \frac{x + 3y}{10}\right)$, which equals $(T_2 \circ T_1)^{-1}$ from part (b). This verifies the identity.
