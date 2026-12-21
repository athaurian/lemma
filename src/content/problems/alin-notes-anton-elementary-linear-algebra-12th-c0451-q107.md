---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q107"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 107
question_label: "8.2 Exercise 3"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q107.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 482 / book p. 468)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, determine whether the linear transformation is one-to-one by finding its kernel and then applying Theorem 8.2.1.

a. $T : \mathbb{R}^{2} \to \mathbb{R}^{2}$, where $T(x,y) = (y,x)$

b. $T : \mathbb{R}^{2} \to \mathbb{R}^{3}$, where $T(x,y) = (x,y,x+y)$

c. $T : \mathbb{R}^{3} \to \mathbb{R}^{2}$, where $T(x,y,z) = (x+y+z, x-y-z)$

## Hint

Solve $T(\mathbf{x}) = \mathbf{0}$ in each case.

## Solution

**a.** $T(x,y) = (y,x) = (0,0)$ forces $x = y = 0$, so the kernel is $\{0\}$ and $T$ is one-to-one.

**b.** $T(x,y) = (x,y,x+y) = (0,0,0)$ forces $x = y = 0$, so $T$ is one-to-one.

**c.** The equations $x+y+z = 0$ and $x-y-z = 0$ are solved by $x = 0$ and $y+z = 0$, so the kernel is $\{(0,t,-t)\} \neq \{0\}$ and $T$ is not one-to-one.
