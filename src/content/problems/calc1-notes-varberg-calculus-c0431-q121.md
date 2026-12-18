---
id: "calc1-notes-varberg-calculus-c0431-q121"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 121
question_label: "Problem Set 8.3 #30"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q121.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
rubric_files: []
references:
  - kind: problem
    label: Problem 29
    id: calc1-notes-varberg-calculus-c0431-q120
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Do Problem 29 assuming that $f(t)=100{,}000+1000t$.

## Hint

Compute $\int_0^{\infty}(100000+1000t)e^{-0.08t}dt$ term by term.

## Solution

$$
FP=\int_0^{\infty}(100000+1000t)e^{-0.08t}dt=\frac{100000}{0.08}+1000\cdot\frac{1}{0.08^2}=1{,}250{,}000+156{,}250=\boxed{1{,}406{,}250}.
$$

(The second integral uses $\int_0^\infty te^{-rt}dt=1/r^2$.) The present value is \$1{,}406{,}250.
