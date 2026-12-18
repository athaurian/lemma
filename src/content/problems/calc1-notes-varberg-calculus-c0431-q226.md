---
id: calc1-notes-varberg-calculus-c0431-q226
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 226
question_label: 'Problem Set 8.5 Sample Test #9'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q226.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q229
- calc1-notes-varberg-calculus-c0431-q069
duplicate_of: calc1-notes-varberg-calculus-c0431-q229
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x\to0^+}(\sin x)^{1/x}$$

## Hint

This is a $0^\infty$ form. Take logarithms: $\ln y=\dfrac{\ln(\sin x)}{x}$.

## Solution

Let $y=(\sin x)^{1/x}$, so $\ln y=\dfrac{\ln(\sin x)}{x}$. Since $\ln(\sin x)\sim\ln x\to-\infty$ and $x\to0^+$, $\ln y\to-\infty$. Hence

$$\lim_{x\to0^+}(\sin x)^{1/x}=\boxed{0}.$$
