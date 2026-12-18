---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q81"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 81
question_label: "2.5 #33"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Use the Schröder-Bernstein theorem to show that $(0, 1)$ and $[0, 1]$ have the same cardinality.

## Hint

Find an injection in each direction: the identity from $(0,1)$ into $[0,1]$, and an affine map from $[0,1]$ into $(0,1)$.

## Solution

Injection $(0,1) \to [0,1]$: $f(x) = x$.

Injection $[0,1] \to (0,1)$: $g(x) = \dfrac{x + 1}{3}$, which maps $[0,1]$ onto $[\frac13, \frac23] \subset (0,1)$ and is one-to-one.

By the Schröder-Bernstein theorem (Theorem 2), if there are one-to-one functions in both directions, then $|(0,1)| = |[0,1]|$.
