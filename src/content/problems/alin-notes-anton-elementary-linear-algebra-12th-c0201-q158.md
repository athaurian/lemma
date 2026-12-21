---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q158"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-12e-es42"
question_number: 158
question_label: "20"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 233)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Show that the following sets of functions are subspaces of $F(-\infty, \infty)$.

(a) All continuous functions on $(-\infty, \infty)$.

(b) All differentiable functions on $(-\infty, \infty)$.

(c) All differentiable functions on $(-\infty, \infty)$ that satisfy $\mathbf{f}' + 2\mathbf{f} = 0$.

## Hint

Use the calculus facts that sums and constant multiples of continuous or differentiable functions keep those properties, and check that the differential equation is linear.

## Solution

(a) If $f$ and $g$ are continuous, then $f + g$ and $kf$ are continuous by standard theorems of calculus, and the zero function is continuous.

(b) If $f$ and $g$ are differentiable, then $(f + g)' = f' + g'$ and $(kf)' = kf'$ exist, and the zero function is differentiable.

(c) If $f' + 2f = 0$ and $g' + 2g = 0$, then
$$(f + g)' + 2(f + g) = (f' + 2f) + (g' + 2g) = 0, \qquad (kf)' + 2(kf) = k(f' + 2f) = 0,$$
and the zero function satisfies the equation. So this set is closed under both operations, and it is a subspace.

## Rubric Notes

No official answer is printed for even-numbered exercises.
