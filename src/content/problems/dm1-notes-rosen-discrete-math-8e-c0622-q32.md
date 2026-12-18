---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q32"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q32.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

32. Let $R$ be the relation $\{(1, 2), (1, 3), (2, 3), (2, 4), (3, 1)\}$, and let $S$ be the relation $\{(2, 1), (3, 1), (3, 2), (4, 2)\}$. Find $S \circ R$.

## Hint

$S \circ R$ means first $R$, then $S$: include $(a, c)$ for each $b$ with $(a, b) \in R$ and $(b, c) \in S$.

## Solution

Match second coordinates of $R$ with first coordinates of $S$:

- $(1, 2) \in R$ and $(2, 1) \in S$ give $(1, 1)$.
- $(1, 3) \in R$ and $(3, 1), (3, 2) \in S$ give $(1, 1), (1, 2)$.
- $(2, 3) \in R$ and $(3, 1), (3, 2) \in S$ give $(2, 1), (2, 2)$.
- $(2, 4) \in R$ and $(4, 2) \in S$ give $(2, 2)$.
- $(3, 1) \in R$: no pair of $S$ starts with $1$.

Collecting distinct pairs,
$$S \circ R = \boxed{\{(1, 1), (1, 2), (2, 1), (2, 2)\}}.$$
