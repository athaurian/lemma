---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 137
question_label: "6.2 Exercise 42"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $\{v_1, v_2, \ldots, v_r\}$ be a basis for an inner product space $V$. Prove that the zero vector is the only vector in $V$ that is orthogonal to all of the basis vectors.

## Hint

Express a vector orthogonal to all basis vectors in the basis and compute its inner product with itself.

## Solution

Suppose $z$ is orthogonal to every $v_i$. Since the $v_i$ form a basis, $z = c_1v_1+\cdots+c_rv_r$ and

$$\langle z,z\rangle = \sum_{i=1}^r c_i\langle v_i,z\rangle = \sum_{i=1}^r c_i\cdot 0 = 0.$$

By the positivity axiom $z = 0$.
