---
id: "calc1-notes-varberg-calculus-c0431-q181"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 181
question_label: "Problem Set 8.4 #47"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references:
  - kind: problem
    label: Problem 46
    id: calc1-notes-varberg-calculus-c0431-q180
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use the Comparison Test of Problem 46 to show that $\displaystyle\int_1^{\infty}e^{-x^2}\,dx$ converges. Hint: $e^{-x^2}\le e^{-x}$ on $[1,\infty)$.

## Hint

For $x\ge1$, $x^2\ge x$, so $e^{-x^2}\le e^{-x}$, and $\int_1^\infty e^{-x}dx$ converges.

## Solution

For $x\ge1$, $x^2\ge x$, hence $e^{-x^2}\le e^{-x}$. Since

$$\int_1^{\infty}e^{-x}dx=e^{-1}$$

converges, the Comparison Test gives that $\int_1^{\infty}e^{-x^2}dx$ converges.
