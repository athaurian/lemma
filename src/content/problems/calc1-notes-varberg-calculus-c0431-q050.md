---
id: "calc1-notes-varberg-calculus-c0431-q050"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 50
question_label: "Problem Set 8.2 #8"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q050.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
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

$$\lim_{x \to (1/2)^-} \frac{\ln(4-8x^2)}{\tan \pi x}$$

## Hint

Check the form: as $x\to(1/2)^-$, $4-8x^2\to 2$ so the numerator tends to $\ln 2$, while $\tan\pi x\to +\infty$.

## Solution

As $x\to(1/2)^-$, $4-8x^2\to 2$, so $\ln(4-8x^2)\to\ln 2$, a finite number, while $\tan\pi x\to+\infty$. Hence

$$\lim_{x\to(1/2)^-}\frac{\ln(4-8x^2)}{\tan \pi x}=\boxed{0}.$$

This is not an indeterminate form, so l'Hôpital's Rule is not needed.
