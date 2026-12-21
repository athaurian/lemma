---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q038"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 38
question_label: "4.9 Exercise 38"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q038.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. What conditions must be satisfied by $b_1, b_2, b_3, b_4, \text{ and } b_5$ for the overdetermined linear system
$$x_1 - 3x_2 = b_1$$
$$x_1 - 2x_2 = b_2$$
$$x_1 + x_2 = b_3$$
$$x_1 - 4x_2 = b_4$$
$$x_1 + 5x_2 = b_5$$
to be consistent?

## Hint

Solve the first two equations for $x_1$ and $x_2$, then substitute into the remaining three. Equivalently, the conditions say that $\mathbf{b}$ is orthogonal to a basis of the null space of $A^T$.

## Solution

From the first two equations,
$$x_2 = b_2 - b_1,\qquad x_1 = b_1 + 3x_2 = 3b_2 - 2b_1.$$
Substituting into the other three equations:
$$b_3 = x_1 + x_2 = (3b_2 - 2b_1) + (b_2 - b_1) = 4b_2 - 3b_1,$$
$$b_4 = x_1 - 4x_2 = (3b_2 - 2b_1) - 4(b_2 - b_1) = 2b_1 - b_2,$$
$$b_5 = x_1 + 5x_2 = (3b_2 - 2b_1) + 5(b_2 - b_1) = 8b_2 - 7b_1.$$
So the system is consistent exactly when
$$b_3 = 4b_2 - 3b_1,\qquad b_4 = 2b_1 - b_2,\qquad b_5 = 8b_2 - 7b_1.$$
