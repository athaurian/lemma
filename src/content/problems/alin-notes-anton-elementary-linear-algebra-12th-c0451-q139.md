---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 139
question_label: "8.2 Exercise 35"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $T : \mathbb{R}^{3} \to \mathbb{R}^{3}$ be the orthogonal projection of $\mathbb{R}^{3}$ onto the $xy$-plane. Show that $T \circ T = T$.

## Hint

Projecting a point already in the $xy$-plane leaves it fixed.

## Solution

Write $T(x,y,z) = (x,y,0)$. Then
$$(T \circ T)(x,y,z) = T(x,y,0) = (x,y,0) = T(x,y,z),$$
so $T \circ T = T$ as operators.
