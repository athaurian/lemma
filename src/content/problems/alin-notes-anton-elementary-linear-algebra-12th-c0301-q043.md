---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q043"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.9 (Rank, Nullity, and the Fundamental Matrix Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 43
question_label: "4.9 Exercise 43"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 302 / book p. 288)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

43. Prove: If a vector $\mathbf{v}$ in $\mathbb{R}^n$ is orthogonal to each vector in a basis for a subspace $W$ of $\mathbb{R}^n$, then $\mathbf{v}$ is orthogonal to every vector in $W$.

## Hint

Write an arbitrary vector of $W$ as a linear combination of the basis vectors and use the linearity of the dot product.

## Solution

Let $\{\mathbf{w}_1, \dots, \mathbf{w}_k\}$ be a basis for $W$ and suppose $\mathbf{v} \cdot \mathbf{w}_i = 0$ for every $i$. Any $\mathbf{w} \in W$ can be written as
$$\mathbf{w} = c_1\mathbf{w}_1 + \cdots + c_k\mathbf{w}_k.$$
Using the linearity of the dot product,
$$\mathbf{v} \cdot \mathbf{w} = \mathbf{v} \cdot (c_1\mathbf{w}_1 + \cdots + c_k\mathbf{w}_k) = c_1(\mathbf{v} \cdot \mathbf{w}_1) + \cdots + c_k(\mathbf{v} \cdot \mathbf{w}_k) = c_1 \cdot 0 + \cdots + c_k \cdot 0 = 0.$$
So $\mathbf{v}$ is orthogonal to every vector in $W$.
