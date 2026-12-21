---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q063"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 4 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 63
question_label: "Chapter 4 Supplementary Exercise 16"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 304 / book p. 290)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $S$ is a basis for a vector space $V$, then for any vectors $\mathbf{u}$ and $\mathbf{v}$ in $V$ and any scalar $k$, the following relationships hold.

a. $(\mathbf{u} + \mathbf{v})_S = (\mathbf{u})_S + (\mathbf{v})_S$

b. $(k\mathbf{u})_S = k(\mathbf{u})_S$

## Hint

Write both vectors in the basis and use the uniqueness of coordinates.

## Solution

Let $S = \{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$ and write
$$\mathbf{u} = \sum_{i=1}^n a_i\mathbf{v}_i, \qquad \mathbf{v} = \sum_{i=1}^n b_i\mathbf{v}_i,$$
so $(\mathbf{u})_S = (a_1, \ldots, a_n)$ and $(\mathbf{v})_S = (b_1, \ldots, b_n)$.

**a.** By the linearity of the vector space operations,
$$\mathbf{u} + \mathbf{v} = \sum_{i=1}^n (a_i + b_i)\mathbf{v}_i.$$
The coordinates relative to a basis are unique, so
$$(\mathbf{u} + \mathbf{v})_S = (a_1 + b_1, \ldots, a_n + b_n) = (\mathbf{u})_S + (\mathbf{v})_S.$$

**b.** Similarly,
$$k\mathbf{u} = \sum_{i=1}^n (ka_i)\mathbf{v}_i,$$
hence $(k\mathbf{u})_S = (ka_1, \ldots, ka_n) = k(a_1, \ldots, a_n) = k(\mathbf{u})_S$ by uniqueness of coordinates.
