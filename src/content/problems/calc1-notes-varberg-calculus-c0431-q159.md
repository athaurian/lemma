---
id: "calc1-notes-varberg-calculus-c0431-q159"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 159
question_label: "Problem Set 8.4 #25"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q159.py"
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

$$\int_0^{\pi} \frac{dx}{\cos x-1}$$

## Hint

The integrand is infinite at both endpoints. Near 0, $\cos x-1\sim -x^2/2$.

## Solution

Near $x=0$, $\dfrac{1}{\cos x-1}\sim-\dfrac{2}{x^2}$, whose integral diverges (and likewise near $\pi$). Hence

$$\int_0^{\pi}\frac{dx}{\cos x-1}$$

diverges.
