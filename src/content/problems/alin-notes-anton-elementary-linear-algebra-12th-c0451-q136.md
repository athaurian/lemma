---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 136
question_label: "8.2 Exercise 32"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q136.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_1 : \mathbb{R}^{2} \to \mathbb{R}^{2}$ and $T_2 : \mathbb{R}^{2} \to \mathbb{R}^{2}$ be the linear operators given by the formulas
$$T_1(x,y) = (x+y, x-y) \quad \text{and} \quad T_2(x,y) = (2x+y, x-2y).$$
a. Show that $T_1$ and $T_2$ are one-to-one.

b. Find formulas for
$$T_1^{-1}(x,y), \quad T_2^{-1}(x,y), \quad (T_2 \circ T_1)^{-1}(x,y).$$
c. Verify that $(T_2 \circ T_1)^{-1} = T_1^{-1} \circ T_2^{-1}$.

## Hint

In each case solve the two linear equations for the original variables.

## Solution

**a.** $\ker(T_1) = \{0\}$: from $x+y = x-y = 0$ we get $x = y = 0$. $\ker(T_2) = \{0\}$: from $2x+y = x-2y = 0$, $y = -2x$ and $x + 4x = 0$ give $x = 0$.

**b.** Solving,
$$T_1^{-1}(x,y) = \left(\frac{x+y}{2}, \frac{x-y}{2}\right), \qquad T_2^{-1}(x,y) = \left(\frac{2x+y}{5}, \frac{x-2y}{5}\right).$$
Also $(T_2 \circ T_1)(x,y) = T_2(x+y, x-y) = (3x+y, -x+3y)$, so
$$(T_2 \circ T_1)^{-1}(x,y) = \left(\frac{3x-y}{10}, \frac{x+3y}{10}\right).$$

**c.** Applying $T_1^{-1}$ to $T_2^{-1}(x,y) = \left(\frac{2x+y}{5}, \frac{x-2y}{5}\right)$,
$$T_1^{-1}\left(\frac{2x+y}{5}, \frac{x-2y}{5}\right) = \left(\frac{\frac{2x+y}{5}+\frac{x-2y}{5}}{2}, \frac{\frac{2x+y}{5}-\frac{x-2y}{5}}{2}\right) = \left(\frac{3x-y}{10}, \frac{x+3y}{10}\right),$$
which agrees with $(T_2 \circ T_1)^{-1}$.
