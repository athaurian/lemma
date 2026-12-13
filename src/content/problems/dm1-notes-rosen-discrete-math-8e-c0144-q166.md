---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q166"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q166.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Let $f(x) = ax + b$ and $g(x) = cx + d$, where $a$, $b$, $c$, and $d$ are constants. Determine necessary and sufficient conditions on the constants $a$, $b$, $c$, and $d$ so that $f \circ g = g \circ f$.

## Hint

Compute both compositions and compare the coefficients of $x$ and the constant terms. The condition is not $a = c$ and $b = d$: try $f(x) = 2x$ and $g(x) = 3x$.

## Solution

$(f \circ g)(x) = a(cx + d) + b = acx + ad + b$ and $(g \circ f)(x) = c(ax + b) + d = acx + bc + d$.

The two linear functions are equal exactly when $ad + b = bc + d$ (the $x$-coefficients already agree). Equivalently $d(a - 1) = b(c - 1)$.

So the necessary and sufficient condition is $\boxed{ad + b = bc + d}$ (equivalently $a d - b c = d - b$).
