---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 101
question_label: "22"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 215)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $V = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ and $W = \{\mathbf{w}_1, \mathbf{w}_2\}$ are two sets of vectors such that each vector in $V$ is orthogonal to each vector in $W$. Prove that if $a_1$, $a_2$, $a_3$, $b_1$, $b_2$ are any scalars, then the vectors $\mathbf{v} = a_1\mathbf{v}_1 + a_2\mathbf{v}_2 + a_3\mathbf{v}_3$ and $\mathbf{w} = b_1\mathbf{w}_1 + b_2\mathbf{w}_2$ are orthogonal.

## Hint

Expand $\mathbf{v} \cdot \mathbf{w}$ by bilinearity and use $\mathbf{v}_i \cdot \mathbf{w}_j = 0$ for every $i, j$.

## Solution

By bilinearity of the dot product,
$$\mathbf{v} \cdot \mathbf{w} = \sum_{i=1}^{3}\sum_{j=1}^{2} a_i b_j (\mathbf{v}_i \cdot \mathbf{w}_j).$$
Every term $\mathbf{v}_i \cdot \mathbf{w}_j$ is zero by hypothesis, so $\mathbf{v} \cdot \mathbf{w} = 0$, that is, $\mathbf{v}$ and $\mathbf{w}$ are orthogonal.
