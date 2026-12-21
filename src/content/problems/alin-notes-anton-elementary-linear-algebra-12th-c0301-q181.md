---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q181"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 181
question_label: "5.3 Exercise 30"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $k$ is a real scalar and $\mathbf{v}$ is a vector in $\mathbb{R}^n$, then Theorem 3.2.1 states that $\|k\mathbf{v}\| = |k|\,\|\mathbf{v}\|$. Is this relationship also true if $k$ is a complex scalar and $\mathbf{v}$ is a vector in $\mathbb{C}^n$? Justify your answer.

## Hint

Compare the squares of the two sides, using $\|k\mathbf{v}\|^2 = (k\mathbf{v})\cdot(k\mathbf{v})$ and the fact that the complex dot product conjugates the second factor.

## Solution

Yes, the relationship remains true. Since $\|k\mathbf{v}\|^2 = (k\mathbf{v})\cdot(k\mathbf{v})$ and the complex dot product is $k\bar{k} = |k|^2$ times the dot product of the entries,

$$\|k\mathbf{v}\|^2 = \sum_{j=1}^{n} (kv_j)\overline{(kv_j)} = \sum_{j=1}^{n} k\bar{k}\,|v_j|^2 = |k|^2 \sum_{j=1}^{n} |v_j|^2 = |k|^2 \|\mathbf{v}\|^2.$$

Both $\|k\mathbf{v}\|$ and $|k|\,\|\mathbf{v}\|$ are nonnegative, so taking square roots gives

$$\|k\mathbf{v}\| = |k|\,\|\mathbf{v}\|.$$

For example, with $k = i$ and $\mathbf{v} = (1, 0)$ in $\mathbb{C}^2$, both sides equal $1$. The relation is therefore valid for complex scalars and vectors in $\mathbb{C}^n$.
