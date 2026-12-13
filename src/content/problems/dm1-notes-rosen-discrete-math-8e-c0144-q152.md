---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q152"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 26
question_label: "26"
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

26. a) Prove that a strictly increasing function from $\mathbb{R}$ to itself is one-to-one.

b) Give an example of an increasing function from $\mathbb{R}$ to itself that is not one-to-one.

## Hint

For (a), take $x \ne y$ and order them. For (b), try a function that is constant on an interval but nondecreasing overall.

## Solution

a) Let $f$ be strictly increasing and suppose $x \ne y$, say $x < y$. Then $f(x) < f(y)$, so $f(x) \ne f(y)$: distinct inputs have distinct outputs, i.e. $f$ is one-to-one.

b) $f(x) = 0$ for $x \le 0$, $f(x) = x$ for $x > 0$: it is increasing (nondecreasing), but $f(-1) = f(0) = 0$, so it is not one-to-one.
