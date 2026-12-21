---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.1 (General Linear Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 72
question_label: "8.1 Exercise 8"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0451-q72.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–9, determine whether the mapping $T$ is a linear transformation, and if so, find its kernel.

$T : F(-\infty,\infty) \to F(-\infty,\infty)$, where

a. $T(f(x)) = 1 + f(x)$

b. $T(f(x)) = f(x+1)$

## Hint

For (a) check $T(0)$. For (b) use the definition of addition and scalar multiplication of functions.

## Solution

**a. Not linear.** $T(0) = 1 \neq 0$.

**b. Linear.** $T(f+g) = (f+g)(x+1) = f(x+1)+g(x+1) = T(f)+T(g)$ and $T(kf) = kf(x+1) = kT(f)$. The kernel is $\{0\}$, since $f(x+1) = 0$ for all $x$ means $f \equiv 0$.
