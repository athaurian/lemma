---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 61
question_label: "4.5 Exercise 30"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T_A: \mathbb{R}^n \to \mathbb{R}^n$ be multiplication by an invertible matrix $A$, and let $\{\mathbf{u}_1, \mathbf{u}_2, \ldots, \mathbf{u}_n\}$ be a basis for $\mathbb{R}^n$. Prove that $\{T_A(\mathbf{u}_1), T_A(\mathbf{u}_2), \ldots, T_A(\mathbf{u}_n)\}$ is also a basis for $\mathbb{R}^n$.

## Hint

Show linear independence by multiplying $c_1A\mathbf{u}_1 + \cdots + c_nA\mathbf{u}_n = \mathbf{0}$ by $A^{-1}$, and show spanning by expanding $A^{-1}\mathbf{b}$ in the basis $\{\mathbf{u}_i\}$.

## Solution

Write $\mathbf{w}_i = T_A(\mathbf{u}_i) = A\mathbf{u}_i$.

**Linearly independent.** Suppose
$$c_1\mathbf{w}_1 + \cdots + c_n\mathbf{w}_n = \mathbf{0},$$
that is, $A(c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n) = \mathbf{0}$. Multiplying by $A^{-1}$ gives $c_1\mathbf{u}_1 + \cdots + c_n\mathbf{u}_n = \mathbf{0}$, and the linear independence of the $\mathbf{u}_i$ gives $c_1 = \cdots = c_n = 0$.

**Spanning.** Let $\mathbf{b}$ be any vector in $\mathbb{R}^n$. Since the $\mathbf{u}_i$ form a basis, $A^{-1}\mathbf{b} = d_1\mathbf{u}_1 + \cdots + d_n\mathbf{u}_n$ for some scalars $d_i$. Multiplying by $A$,
$$\mathbf{b} = d_1A\mathbf{u}_1 + \cdots + d_nA\mathbf{u}_n = d_1\mathbf{w}_1 + \cdots + d_n\mathbf{w}_n.$$
Thus the $\mathbf{w}_i$ span $\mathbb{R}^n$ and, being linearly independent, form a basis.
