---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q151"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Let $f : \mathbb{R} \to \mathbb{R}$ and let $f(x) > 0$ for all $x \in \mathbb{R}$. Show that $f(x)$ is strictly decreasing if and only if the function $g(x) = 1/f(x)$ is strictly increasing.

## Hint

Same reciprocal trick as in the previous exercise: for positive values, reciprocation reverses the order.

## Solution

($\Rightarrow$) Suppose $f$ is strictly decreasing and $x < y$. Then $f(x) > f(y) > 0$, so $1/f(x) < 1/f(y)$: $g$ is strictly increasing.

($\Leftarrow$) Suppose $g = 1/f$ is strictly increasing and $x < y$. Then $1/f(x) < 1/f(y)$ with positive values, so $f(x) > f(y)$: $f$ is strictly decreasing.
