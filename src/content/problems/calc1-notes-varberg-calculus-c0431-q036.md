---
id: "calc1-notes-varberg-calculus-c0431-q036"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 36
question_label: "Problem Set 8.1 #36"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q036.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)"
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

Use a CAS to evaluate the limit.

$$\lim_{x\to 0}\frac{(1-\cos x^2)^2}{x^3\sin x}$$

## Hint

Use $1-\cos u\sim u^2/2$ with $u=x^2$, and $\sin x\sim x$.

## Solution

As $x\to 0$, $1-\cos x^2\sim \dfrac{(x^2)^2}{2}=\dfrac{x^4}{2}$, so the numerator is $\sim \dfrac{x^8}{4}$, while $x^3\sin x\sim x^4$. Hence

$$\lim_{x\to 0}\frac{(1-\cos x^2)^2}{x^3\sin x}=\lim_{x\to 0}\frac{x^8/4}{x^4}=\boxed{0}.$$
