---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q153"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

27. a) Prove that a strictly decreasing function from $\mathbb{R}$ to itself is one-to-one.

b) Give an example of a decreasing function from $\mathbb{R}$ to itself that is not one-to-one.

## Hint

For (a), if $x < y$ then $f(x) > f(y)$. For (b), use a function that is constant on an interval, like $-\lfloor x \rfloor$.

## Solution

a) Let $f$ be strictly decreasing and $x \ne y$, say $x < y$. Then $f(x) > f(y)$, so $f(x) \ne f(y)$: $f$ is one-to-one.

b) $f(x) = \boxed{-\lfloor x \rfloor}$: it is decreasing (nonincreasing), but $f(0) = f(1/2) = 0$, so it is not one-to-one.
