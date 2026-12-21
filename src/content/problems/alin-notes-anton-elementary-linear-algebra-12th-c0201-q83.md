---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q83"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch3sup"
question_number: 83
question_label: "4"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 214)"
rubric_files: []
has_diagram: false
---

## Problem

(a) The set of all vectors in $\mathbb{R}^2$ that are orthogonal to a nonzero vector is what kind of geometric object?

(b) The set of all vectors in $\mathbb{R}^3$ that are orthogonal to a nonzero vector is what kind of geometric object?

(c) The set of all vectors in $\mathbb{R}^2$ that are orthogonal to two noncollinear vectors is what kind of geometric object?

(d) The set of all vectors in $\mathbb{R}^3$ that are orthogonal to two noncollinear vectors is what kind of geometric object?

## Hint

The set orthogonal to a nonzero vector is its orthogonal complement, with dimension $n - 1$ in $\mathbb{R}^n$. Adding independent constraints decreases the dimension.

## Solution

(a) In $\mathbb{R}^2$, the vectors orthogonal to a nonzero $\mathbf{v}$ form a line through the origin (a one-dimensional subspace), the orthogonal complement of $\mathbf{v}$.

(b) In $\mathbb{R}^3$, they form a plane through the origin (a two-dimensional subspace).

(c) Two noncollinear vectors in $\mathbb{R}^2$ already span $\mathbb{R}^2$, so the only vector orthogonal to both is $\mathbf{0}$, that is, the set is the origin.

(d) Two noncollinear vectors in $\mathbb{R}^3$ span a plane, so the orthogonal complement is a line through the origin (the normal direction to that plane).
