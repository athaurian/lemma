---
id: calc1-notes-varberg-calculus-c0431-q066
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 66
question_label: 'Problem Set 8.2 #24'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q066.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q075
duplicate_of: calc1-notes-varberg-calculus-c0431-q075
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} (\cos x)^{1/x^2}$$

## Hint

This is a $1^\infty$ form. Take logarithms and use $\ln(\cos x)\sim -x^2/2$.

## Solution

Let $y=(\cos x)^{1/x^2}$. Then

$$\ln y=\frac{\ln(\cos x)}{x^2},$$

an $0/0$ form. By l'Hôpital's Rule, $\ln y\to\dfrac{-\tan x}{2x}\to -\dfrac{1}{2}$. Hence

$$\lim_{x\to 0}(\cos x)^{1/x^2}=\boxed{e^{-1/2}}.$$
