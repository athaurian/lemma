---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

43. Prove part (a) of Theorem 3.3.4.

## Hint

Adapt the proof of part (b): project a vector from a point $P_0$ to the line onto the normal, and use the line equation to eliminate the constant.

## Solution

Let the line be $ax + by + c = 0$ with normal $\mathbf{n} = (a, b)$, and let $P_0(x_0, y_0)$ be the given point. Choose any point $Q(x_1, y_1)$ on the line, so $ax_1 + by_1 + c = 0$.

The distance $D$ from $P_0$ to the line is the norm of the projection of $\overrightarrow{QP_0} = (x_0 - x_1, y_0 - y_1)$ on $\mathbf{n}$:

$$D = \left\|\operatorname{proj}_{\mathbf{n}}\overrightarrow{QP_0}\right\| = \frac{|\overrightarrow{QP_0}\cdot\mathbf{n}|}{\|\mathbf{n}\|} = \frac{|a(x_0 - x_1) + b(y_0 - y_1)|}{\sqrt{a^2 + b^2}}.$$

Since $Q$ lies on the line, $ax_1 + by_1 = -c$, so the numerator is $|ax_0 + by_0 + c|$. Hence

$$D = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}.$$
