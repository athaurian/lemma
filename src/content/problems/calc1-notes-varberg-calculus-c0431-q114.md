---
id: "calc1-notes-varberg-calculus-c0431-q114"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 114
question_label: "Problem Set 8.3 #23"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q114.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

$$\int_0^{\infty} e^{-x}\cos x\,dx$$

Hint: Use a table of integrals or a CAS.

## Hint

Integrate by parts twice, or use $\int e^{ax}\cos bx\,dx=\frac{e^{ax}(a\cos bx+b\sin bx)}{a^2+b^2}$ with $a=-1$, $b=1$.

## Solution

Using $\int e^{-x}\cos x\,dx=\dfrac{e^{-x}(-\cos x+\sin x)}{2}$:

$$\int_0^{\infty}e^{-x}\cos x\,dx=\left[\frac{e^{-x}(\sin x-\cos x)}{2}\right]_0^{\infty}=0-\frac{-1}{2}=\boxed{\frac12}.$$
