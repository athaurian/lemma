---
id: calc1-notes-varberg-calculus-c0431-q071
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 71
question_label: 'Problem Set 8.2 #29'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q071.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q060
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \left(\csc x - \frac{1}{x}\right)$$

## Hint

Combine: $\csc x-\frac1x=\dfrac{x-\sin x}{x\sin x}$ and use $\sin x\sim x$.

## Solution

$$\csc x-\frac{1}{x}=\frac{x-\sin x}{x\sin x}.$$

For small $x$, $x-\sin x\sim \dfrac{x^3}{6}$ and $x\sin x\sim x^2$, so the quotient is $\sim \dfrac{x^3/6}{x^2}=\dfrac{x}{6}\to 0$. Hence

$$\lim_{x\to 0}\left(\csc x-\frac{1}{x}\right)=\boxed{0}.$$
