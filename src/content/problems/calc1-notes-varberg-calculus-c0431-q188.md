---
id: "calc1-notes-varberg-calculus-c0431-q188"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 188
question_label: "Problem Set 8.4 #54"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q188.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references:
  - kind: problem
    label: Problem 53
    id: calc1-notes-varberg-calculus-c0431-q187
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use a CAS to evaluate $\displaystyle\int_0^{\infty}x^{n-1}e^{-x}\,dx$ for $n=1,2,3,4$, and $5$, thereby confirming Problem 53(c).

## Hint

The value is $(n-1)!$.

## Solution

$$\int_0^{\infty}x^{n-1}e^{-x}dx=\boxed{(n-1)!}$$

so the values for $n=1,2,3,4,5$ are $1,1,2,6,24$, matching $\Gamma(n)=(n-1)!$ from Problem 53(c).
