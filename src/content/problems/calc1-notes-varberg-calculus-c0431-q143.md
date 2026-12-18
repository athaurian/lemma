---
id: "calc1-notes-varberg-calculus-c0431-q143"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 143
question_label: "Problem Set 8.4 #9"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q143.py"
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

$$\int_{-1}^{128} x^{-5/7}\,dx$$

## Hint

The integrand is infinite at $x=0$, but $5/7<1$ so each half converges. An antiderivative is $\frac72 x^{2/7}$.

## Solution

For $x\neq 0$, $\int x^{-5/7}dx=\frac72 x^{2/7}$, and the singularity at 0 is integrable because $5/7<1$. Hence

$$\int_{-1}^{128}x^{-5/7}dx=\left[\frac72 x^{2/7}\right]_{-1}^{128}=\frac72\left(128^{2/7}-(-1)^{2/7}\right)=\frac72(4-1)=\boxed{\frac{21}{2}}.$$
