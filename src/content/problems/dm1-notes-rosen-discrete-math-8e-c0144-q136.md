---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q136"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 10
question_label: "10"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q136.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

10. Determine whether each of these functions from $\{a, b, c, d\}$ to itself is one-to-one.

a) $f(a) = b$, $f(b) = a$, $f(c) = c$, $f(d) = d$

b) $f(a) = b$, $f(b) = b$, $f(c) = d$, $f(d) = c$

c) $f(a) = d$, $f(b) = b$, $f(c) = c$, $f(d) = d$

## Hint

A function is one-to-one when no two different inputs share an output: check whether the four image values are all distinct.

## Solution

a) Images $b, a, c, d$ are all distinct: one-to-one.

b) $f(a) = f(b) = b$: two inputs share an image, so not one-to-one.

c) $f(a) = d$ and $f(d) = d$: not one-to-one.
