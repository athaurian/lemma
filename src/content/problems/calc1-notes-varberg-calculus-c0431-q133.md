---
id: "calc1-notes-varberg-calculus-c0431-q133"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 133
question_label: "Problem Set 8.3 #42"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q133.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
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

Approximate $\displaystyle\int_0^{a}\frac{1}{1+x^2}\,dx$ for $a=10$, $50$, and $100$.

## Hint

The antiderivative is $\tan^{-1}x$.

## Solution

$$\int_0^{a}\frac{dx}{1+x^2}=\tan^{-1}a.$$

Hence for $a=10$: $\tan^{-1}10\approx \boxed{1.4711}$; for $a=50$: $\tan^{-1}50\approx \boxed{1.5508}$; for $a=100$: $\tan^{-1}100\approx \boxed{1.5608}$. All are close to $\pi/2\approx 1.5708$.
