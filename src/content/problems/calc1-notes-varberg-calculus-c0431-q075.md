---
id: calc1-notes-varberg-calculus-c0431-q075
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 75
question_label: 'Problem Set 8.2 #33'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q075.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q066
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} (\cos x)^{1/x}$$

## Hint

This is a $1^\infty$ form. Take logarithms and use $\ln(\cos x)\sim -x^2/2$.

## Solution

Let $y=(\cos x)^{1/x}$, so $\ln y=\dfrac{\ln(\cos x)}{x}$. Since $\ln(\cos x)\sim -\dfrac{x^2}{2}$,

$$\ln y\sim -\frac{x}{2}\to 0,$$

hence $\lim_{x\to 0}y=e^0=\boxed{1}$.
