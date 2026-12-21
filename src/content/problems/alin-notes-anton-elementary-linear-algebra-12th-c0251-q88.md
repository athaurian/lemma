---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q88"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 88
question_label: "4.6 Exercise 23"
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

Let $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_r\}$ be a nonempty set of vectors in an $n$-dimensional vector space $V$. Prove that if the vectors in $S$ span $V$, then the coordinate vectors $(\mathbf{v}_1)_S, (\mathbf{v}_2)_S, \ldots, (\mathbf{v}_r)_S$ span $\mathbb{R}^n$, and conversely.

## Hint

Use the linearity of the coordinate map and the fact that it is onto $\mathbb{R}^n$.

## Solution

The coordinate map is linear, one-to-one, and onto $\mathbb{R}^n$.

**Forward.** Suppose $\mathbf{v}_1, \ldots, \mathbf{v}_r$ span $V$. Let $\mathbf{x} \in \mathbb{R}^n$. Since the coordinate map is onto, $\mathbf{x} = (\mathbf{v})_S$ for some $\mathbf{v} \in V$. Write $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r$. Then
$$\mathbf{x} = (\mathbf{v})_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S,$$
so the coordinate vectors span $\mathbb{R}^n$.

**Converse.** Suppose the coordinate vectors span $\mathbb{R}^n$. Let $\mathbf{v} \in V$. Then $(\mathbf{v})_S = c_1(\mathbf{v}_1)_S + \cdots + c_r(\mathbf{v}_r)_S = (c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r)_S$ for some scalars $c_i$. Since coordinate vectors are unique, $\mathbf{v} = c_1\mathbf{v}_1 + \cdots + c_r\mathbf{v}_r$, so the $\mathbf{v}_i$ span $V$.
