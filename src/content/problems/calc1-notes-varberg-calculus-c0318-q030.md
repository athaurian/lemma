---
id: "calc1-notes-varberg-calculus-c0318-q030"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The Parabolic Rule is exact for this cubic, so its entry equals the exact value."
---

## Problem

26. Without doing any calculations, rank from smallest to largest the approximations of $\int_1^3 (x^3+x^2+x+1)\,dx$ for the following methods: left Riemann sum, right Riemann sum, Trapezoidal Rule, Parabolic Rule.

## Hint

On $[1,3]$ this polynomial is increasing and concave up. Recall also that the Parabolic Rule is exact for cubics.

## Solution

On $[1,3]$, $f(x)=x^3+x^2+x+1$ is increasing ($f'>0$) and concave up ($f''=6x+2>0$). Hence the left sum underestimates, the right sum overestimates, and the trapezoidal estimate overestimates (chords above a concave-up graph), while the midpoint sum would underestimate. Because $f$ is a cubic, the Parabolic Rule is exact. Therefore

$$\boxed{\text{LRS} < \text{Parabolic} < \text{Trap} < \text{RRS}}.$$
