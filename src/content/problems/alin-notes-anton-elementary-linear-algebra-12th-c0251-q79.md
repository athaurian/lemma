---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 79
question_label: "4.6 Exercise 14"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be a basis for a vector space $V$. Show that $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ is also a basis, where $\mathbf{u}_1 = \mathbf{v}_1$, $\mathbf{u}_2 = \mathbf{v}_1 + \mathbf{v}_2$, and $\mathbf{u}_3 = \mathbf{v}_1 + \mathbf{v}_2 + \mathbf{v}_3$.

## Hint

Solve $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3 = \mathbf{0}$ in terms of $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$.

## Solution

Suppose
$$c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3 = \mathbf{0}.$$
Substituting the definitions,
$$(c_1 + c_2 + c_3)\mathbf{v}_1 + (c_2 + c_3)\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}.$$
Since $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent,
$$c_1 + c_2 + c_3 = 0, \qquad c_2 + c_3 = 0, \qquad c_3 = 0,$$
which gives $c_3 = 0$, then $c_2 = 0$, then $c_1 = 0$. Thus $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ is linearly independent.

Moreover, $\mathbf{v}_1 = \mathbf{u}_1$, $\mathbf{v}_2 = \mathbf{u}_2 - \mathbf{u}_1$, and $\mathbf{v}_3 = \mathbf{u}_3 - \mathbf{u}_2$, so every vector in $V$ is a combination of $\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3$. The set spans $V$ and is linearly independent, hence is a basis.
