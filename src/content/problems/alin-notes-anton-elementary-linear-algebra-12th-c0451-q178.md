---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 178
question_label: "8.3 Exercise 23"
points: null
language: "en"
topics:
  - "linear-transformations"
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

Working with Proofs. Prove that if $U$, $V$, and $W$ are vector spaces such that $U$ is isomorphic to $V$ and $V$ is isomorphic to $W$, then $U$ is isomorphic to $W$.

## Hint

Compose the two isomorphisms.

## Solution

Let $T_1 : U \to V$ and $T_2 : V \to W$ be isomorphisms. Then $T_2 \circ T_1 : U \to W$ is linear, and it is one-to-one and onto because it is a composition of maps with those properties (a composition of one-to-one maps is one-to-one, and a composition of onto maps is onto). Thus $T_2 \circ T_1$ is an isomorphism between $U$ and $W$.
