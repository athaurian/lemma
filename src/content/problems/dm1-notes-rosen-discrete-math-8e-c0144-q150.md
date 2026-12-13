---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q150"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 24
question_label: "24"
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

24. Let $f : \mathbb{R} \to \mathbb{R}$ and let $f(x) > 0$ for all $x \in \mathbb{R}$. Show that $f(x)$ is strictly increasing if and only if the function $g(x) = 1/f(x)$ is strictly decreasing.

## Hint

Use that for positive numbers, taking reciprocals reverses inequalities: $0 < u < v$ implies $1/u > 1/v$. Also $f = 1/g$.

## Solution

($\Rightarrow$) Suppose $f$ is strictly increasing and $x < y$. Then $0 < f(x) < f(y)$, so $1/f(x) > 1/f(y)$: $g$ is strictly decreasing.

($\Leftarrow$) Suppose $g = 1/f$ is strictly decreasing and $x < y$. Then $g(x) > g(y)$, i.e. $1/f(x) > 1/f(y)$ with both $f$ values positive. For positive numbers, $1/u > 1/v$ implies $u < v$: hence $f(x) < f(y)$ and $f$ is strictly increasing.
