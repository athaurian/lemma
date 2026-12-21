---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 105
question_label: "8.2 Exercise 1"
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

a. The orthogonal projection onto the $x$-axis in $\mathbb{R}^{2}$.

b. The reflection about the $y$-axis in $\mathbb{R}^{2}$.

c. The reflection about the line $y = x$ in $\mathbb{R}^{2}$.

## Hint

A matrix operator is one-to-one exactly when its kernel is $\{0\}$.

## Solution

**a. Not one-to-one.** The projection $(x,y) \mapsto (x,0)$ has kernel the $y$-axis, which is nonzero.

**b. One-to-one.** The reflection $(x,y) \mapsto (-x,y)$ has kernel $\{(0,0)\}$.

**c. One-to-one.** The reflection $(x,y) \mapsto (y,x)$ has kernel $\{(0,0)\}$.
