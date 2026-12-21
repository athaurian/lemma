---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q26"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 26
question_label: "4.4 Exercise 29"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 252 / book p. 238)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $\{\mathbf{v}_1, \mathbf{v}_2\}$ is linearly independent and $\mathbf{v}_3$ does not lie in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$, then $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent.

## Hint

Suppose a combination of the three vectors is zero. If the coefficient of $\mathbf{v}_3$ were nonzero, you could solve for $\mathbf{v}_3$.

## Solution

Suppose
$$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
If $c_3 \neq 0$, then
$$\mathbf{v}_3 = -\frac{c_1}{c_3}\mathbf{v}_1 - \frac{c_2}{c_3}\mathbf{v}_2,$$
which puts $\mathbf{v}_3$ in $\operatorname{span}\{\mathbf{v}_1, \mathbf{v}_2\}$, contradicting the hypothesis. Hence $c_3 = 0$, and the equation reduces to $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 = \mathbf{0}$. The linear independence of $\{\mathbf{v}_1, \mathbf{v}_2\}$ then gives $c_1 = c_2 = 0$. Therefore all three coefficients are zero and the set is linearly independent.
