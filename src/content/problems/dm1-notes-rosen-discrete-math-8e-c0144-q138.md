---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q138"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q138.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. Determine whether each of these functions from $\mathbb{Z}$ to $\mathbb{Z}$ is one-to-one.

a) $f(n) = n - 1 \quad$ b) $f(n) = n^2 + 1 \quad$ c) $f(n) = n^3 \quad$ d) $f(n) = \lceil n/2 \rceil$

## Hint

A function is one-to-one if $f(n) = f(m)$ forces $n = m$. To refute it, exhibit two different inputs with the same output.

## Solution

a) $f(n) = n - 1$: $n - 1 = m - 1$ implies $n = m$: one-to-one.

b) $f(n) = n^2 + 1$: $f(1) = f(-1) = 2$: not one-to-one.

c) $f(n) = n^3$: $n^3 = m^3$ implies $n = m$ (cubes are strictly increasing): one-to-one.

d) $f(n) = \lceil n/2 \rceil$: $f(1) = f(2) = 1$: not one-to-one.
