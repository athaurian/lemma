---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 179
question_label: "8.3 Exercise 24"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 491 / book p. 477)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Use the result in Exercise 22 to prove that any two real finite-dimensional vector spaces with the same dimension are isomorphic to one another.

## Hint

Both spaces are isomorphic to $\mathbb{R}^{n}$, and isomorphy is symmetric and transitive.

## Solution

Let $V$ and $W$ be real vector spaces with $\dim V = \dim W = n$. By Theorem 8.3.1 there are coordinate isomorphisms $T_V : V \to \mathbb{R}^{n}$ and $T_W : W \to \mathbb{R}^{n}$. By Exercise 22, $T_W^{-1} : \mathbb{R}^{n} \to W$ is an isomorphism. Then $T_W^{-1} \circ T_V : V \to W$ is a composition of isomorphisms, hence an isomorphism (Exercise 23). So $V$ and $W$ are isomorphic.
