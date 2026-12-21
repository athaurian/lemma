---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 106
question_label: "8.2 Exercise 2"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 482 / book p. 468)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 1–2, determine whether the stated matrix operator is one-to-one.

a. A rotation about the $z$-axis in $\mathbb{R}^{3}$.

b. A reflection about the $xy$-plane in $\mathbb{R}^{3}$.

c. An orthogonal projection onto the $xz$-plane in $\mathbb{R}^{3}$.

## Hint

Look at the kernel of each operator.

## Solution

**a. One-to-one.** A rotation $(x,y,z) \mapsto (x\cos\theta - y\sin\theta,\ x\sin\theta + y\cos\theta,\ z)$ has kernel $\{0\}$ (it is invertible, with inverse the rotation through $-\theta$).

**b. One-to-one.** The reflection $(x,y,z) \mapsto (x,y,-z)$ has kernel $\{0\}$.

**c. Not one-to-one.** The projection $(x,y,z) \mapsto (x,0,z)$ has kernel the $y$-axis, which is nonzero.
