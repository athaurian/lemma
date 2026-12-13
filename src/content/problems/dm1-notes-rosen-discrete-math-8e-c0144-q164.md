---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q164"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 38
question_label: "38"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q164.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 186)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

38. Find $f \circ g$ and $g \circ f$, where $f(x) = x^2 + 1$ and $g(x) = x + 2$, are functions from $\mathbb{R}$ to $\mathbb{R}$.

## Hint

$(f \circ g)(x) = f(g(x))$: substitute $g(x)$ into $f$ first. Order matters: compute both separately and compare.

## Solution

$(f \circ g)(x) = f(g(x)) = f(x + 2) = (x + 2)^2 + 1 = \boxed{x^2 + 4x + 5}$.

$(g \circ f)(x) = g(f(x)) = g(x^2 + 1) = x^2 + 1 + 2 = \boxed{x^2 + 3}$.

(They are different: composition is not commutative.)
