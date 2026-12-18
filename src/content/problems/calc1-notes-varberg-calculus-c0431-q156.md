---
id: "calc1-notes-varberg-calculus-c0431-q156"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 156
question_label: "Problem Set 8.4 #22"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q156.py"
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

$$\int_0^{\pi/2} \frac{\cos x}{(3\sin x)^2}\,dx$$

## Hint

Set $u=\sin x$; the integrand behaves like $\dfrac{1}{9x^2}$ near 0.

## Solution

With $u=\sin x$, $du=\cos x\,dx$:

$$\int_0^{\pi/2}\frac{\cos x}{9\sin^2x}dx=\frac19\int_0^1u^{-2}du=\frac19\left[-\frac1u\right]_0^1=\boxed{\infty}.$$

The integral diverges.
