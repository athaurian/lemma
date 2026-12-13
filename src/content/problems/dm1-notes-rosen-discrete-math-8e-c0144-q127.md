---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q127"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 184)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. Why is $f$ not a function from $\mathbb{R}$ to $\mathbb{R}$ if

a) $f(x) = 1/x$? $\quad$ b) $f(x) = \sqrt{x}$? $\quad$ c) $f(x) = \pm\sqrt{x^2 + 1}$?

## Hint

A function from $\mathbb{R}$ to $\mathbb{R}$ must assign exactly one real number to every real input. Look for an input with no output or with two outputs.

## Solution

a) $f(0) = 1/0$ is undefined: 0 has no image, so $f$ is not defined on all of $\mathbb{R}$.

b) $\sqrt{x}$ is not a real number for $x < 0$: negative inputs have no image.

c) For every $x$ there are two values, $\sqrt{x^2+1}$ and $-\sqrt{x^2+1}$ (e.g. at $x = 1$, both $\sqrt{2}$ and $-\sqrt{2}$): the assignment is not single-valued.
