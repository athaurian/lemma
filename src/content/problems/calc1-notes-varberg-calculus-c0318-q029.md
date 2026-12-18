---
id: "calc1-notes-varberg-calculus-c0318-q029"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)"
paper_slug: "varberg-calculus-5-6"
question_number: 29
question_label: "29"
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
audit_notes: []
---

## Problem

25. Without doing any calculations, rank from smallest to largest the approximations of $\int_0^1 \sqrt{2x+1}\,dx$ for the following methods: left Riemann sum, right Riemann sum, midpoint Riemann sum, Trapezoidal Rule.

## Hint

Decide whether $f(x)=\sqrt{2x+1}$ is increasing and whether it is concave up or down.

## Solution

$f(x)=\sqrt{2x+1}$ is increasing ($f'(x)=1/\sqrt{2x+1}>0$) and concave down ($f''(x) = -(2x+1)^{-3/2} < 0$). For an increasing function the left sum underestimates and the right sum overestimates. For a concave-down function the trapezoidal estimate underestimates and the midpoint estimate overestimates. Also the midpoint value on each subinterval is below the right endpoint, so MRS $<$ RRS, and Trap $=(\text{LRS}+\text{RRS})/2 >$ LRS. Therefore

$$\boxed{\text{LRS} < \text{Trap} < \text{MRS} < \text{RRS}}.$$
