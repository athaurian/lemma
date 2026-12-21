---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 87
question_label: "4.6 Exercise 22"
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

Let $S$ be a basis for an $n$-dimensional vector space $V$. Prove that if $\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r$ form a linearly independent set of vectors in $V$, then the coordinate vectors $(\mathbf{v}_1)_S, (\mathbf{v}_2)_S, \ldots, (\mathbf{v}_r)_S$ form a linearly independent set in $\mathbb{R}^n$, and conversely.

## Hint

The coordinate map $\mathbf{v} \mapsto (\mathbf{v})_S$ is a one-to-one linear map, so it preserves linear combinations and turns zero into zero.

## Solution

The coordinate map is linear and one-to-one: $(a\mathbf{u} + b\mathbf{v})_S = a(\mathbf{u})_S + b(\mathbf{v})_S$ and $(\mathbf{v})_S = \mathbf{0}$ exactly when $\mathbf{v} = \mathbf{0}$ (uniqueness of basis representation).

**Forward.** Suppose $\mathbf{v}_1, \ldots, \mathbf{v}_r$ are linearly independent and
$$c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S = \mathbf{0}.$$
By linearity this is $(c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r)_S = \mathbf{0}$, hence $c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}$, and independence gives $c_1 = \cdots = c_r = 0$.

**Converse.** Suppose the coordinate vectors are linearly independent and $c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r = \mathbf{0}$. Taking coordinates,
$$c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S = \mathbf{0},$$
so $c_1 = \cdots = c_r = 0$ and the $\mathbf{v}_i$ are linearly independent.
