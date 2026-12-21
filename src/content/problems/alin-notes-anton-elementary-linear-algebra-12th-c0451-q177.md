---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.3 (Isomorphism)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 177
question_label: "8.3 Exercise 22"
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

Working with Proofs. Prove that if $T : V \to W$ is an isomorphism, then so is $T^{-1} : W \to V$.

## Hint

$T^{-1}$ is linear (Exercise 45 of Section 8.2) and invertible with inverse $T$.

## Solution

$T$ is one-to-one and onto, so $T^{-1} : W \to V$ exists. It is linear (the inverse of a one-to-one linear transformation is linear, proved in Exercise 45 of Section 8.2). It is also one-to-one and onto: for $\mathbf{v} \in V$, $T^{-1}(T(\mathbf{v})) = \mathbf{v}$ shows onto, and $T^{-1}(\mathbf{w}_1) = T^{-1}(\mathbf{w}_2)$ implies $\mathbf{w}_1 = \mathbf{w}_2$ by applying $T$, showing one-to-one. Hence $T^{-1}$ is an isomorphism.
