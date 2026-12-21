---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 108
question_label: "8.2 Exercise 4"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q108.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 482 / book p. 468)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether the linear transformation is one-to-one by finding its kernel and then applying Theorem 8.2.1.

a. $T : \mathbb{R}^{2} \to \mathbb{R}^{3}$, where $T(x,y) = (x-y, y-x, 2x-2y)$

b. $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$, where $T(x,y) = (0, 2x+3y)$

c. $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$, where $T(x,y) = (x+y, x-y)$

## Hint

Set each output equal to zero and solve the resulting system.

## Solution

**a.** $T(x,y) = (0,0,0)$ forces $x = y$, and any vector with $x = y$ maps to zero, so the kernel is $\operatorname{span}\{(1,1)\}$ and $T$ is not one-to-one.

**b.** $T(x,y) = (0, 2x+3y) = (0,0)$ forces $2x+3y = 0$, a line in the kernel, so $T$ is not one-to-one.

**c.** $x+y = 0$ and $x-y = 0$ force $x = y = 0$, so the kernel is $\{0\}$ and $T$ is one-to-one.
