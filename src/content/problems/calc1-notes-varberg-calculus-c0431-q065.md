---
id: calc1-notes-varberg-calculus-c0431-q065
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 65
question_label: 'Problem Set 8.2 #23'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q065.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q064
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to \infty} x^{1/x}$$

## Hint

Write $x^{1/x}=e^{\ln x/x}$ and use Problem 7's methods.

## Solution

Let $y=x^{1/x}$, so $\ln y=\dfrac{\ln x}{x}\to 0$ by l'Hôpital's Rule ($\infty/\infty$ form): $\dfrac{1/x}{1}\to 0$. Hence

$$\lim_{x\to\infty}x^{1/x}=e^0=\boxed{1}.$$
