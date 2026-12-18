---
id: calc1-notes-varberg-calculus-c0431-q076
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 76
question_label: 'Problem Set 8.2 #34'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q076.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q230
- calc1-notes-varberg-calculus-c0431-q227
- calc1-notes-varberg-calculus-c0431-q053
duplicate_of: calc1-notes-varberg-calculus-c0431-q230
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0^+} x^{1/2}\ln x$$

## Hint

Write $x^{1/2}\ln x = \dfrac{\ln x}{x^{-1/2}}$, an $\infty/\infty$ form.

## Solution

Write $x^{1/2}\ln x=\dfrac{\ln x}{x^{-1/2}}$. By l'Hôpital's Rule,

$$\lim_{x\to 0^+}\frac{\ln x}{x^{-1/2}}=\lim_{x\to 0^+}\frac{1/x}{-\tfrac12 x^{-3/2}}=\lim_{x\to 0^+}(-2x^{1/2})=\boxed{0}.$$
