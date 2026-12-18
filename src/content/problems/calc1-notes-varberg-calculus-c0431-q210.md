---
id: "calc1-notes-varberg-calculus-c0431-q210"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 210
question_label: "Problem Set 8.5 Concepts Test #18"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "F"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: $\displaystyle\int_0^1\frac{dx}{x^{1.001}}$ converges.

## Hint

At $x=0$, $\int_0^1 x^{-p}dx$ converges iff $p<1$.

## Solution

**False.** Here $p=1.001>1$, so $\int_0^1 x^{-1.001}dx=\left[\dfrac{x^{-0.001}}{-0.001}\right]_0^1$ diverges (the term at 0 is infinite).
