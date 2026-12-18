---
id: "calc1-notes-varberg-calculus-c0431-q186"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 186
question_label: "Problem Set 8.4 #52"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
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
    label: Problem 50
    id: calc1-notes-varberg-calculus-c0431-q184
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Using Problem 50, prove that $\displaystyle\int_0^{1}x^{n-1}e^{-x}\,dx$ converges for $n>0$.

## Hint

Near 0, $e^{-x}\le1$, so $x^{n-1}e^{-x}\le x^{n-1}$, and $\int_0^1 x^{n-1}dx$ converges exactly when $n>0$.

## Solution

For $0<x\le1$, $e^{-x}\le1$, so

$$0\le x^{n-1}e^{-x}\le x^{n-1}.$$

The integrand $x^{n-1}$ is infinite at 0 when $0<n<1$, and $\int_0^1x^{n-1}dx=\dfrac{1}{n}$ converges exactly when $n>0$. By the comparison test of Problem 50, $\int_0^1x^{n-1}e^{-x}dx$ converges for $n>0$.
