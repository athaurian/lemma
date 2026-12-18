---
id: "calc1-notes-varberg-calculus-c0431-q154"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 154
question_label: "Problem Set 8.4 #20"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q154.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

$$\int_0^{\pi/2} \csc x\,dx$$

## Hint

$\csc x\sim 1/x$ near 0.

## Solution

Near $x=0$, $\csc x=\dfrac{1}{\sin x}\sim\dfrac1x$, and $\int_0 \dfrac{dx}{x}$ diverges. More explicitly, $\int\csc x\,dx=\ln\left|\tan\dfrac x2\right|\to-\infty$ as $x\to0^+$. Hence

$$\int_0^{\pi/2}\csc x\,dx$$

diverges.
