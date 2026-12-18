---
id: "calc1-notes-varberg-calculus-c0431-q183"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 183
question_label: "Problem Set 8.4 #49"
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

Use the Comparison Test of Problem 46 to determine whether $\displaystyle\int_1^{\infty}\frac{dx}{x^2\ln(x+1)}$ converges or diverges.

## Hint

For $x\ge1$, $\ln(x+1)\ge\ln 2$.

## Solution

For $x\ge1$, $\ln(x+1)\ge\ln2>0$, so

$$0\le\frac{1}{x^2\ln(x+1)}\le\frac{1}{x^2\ln2}.$$

Since $\int_1^{\infty}\dfrac{dx}{x^2}$ converges, the given integral converges by the Comparison Test.
