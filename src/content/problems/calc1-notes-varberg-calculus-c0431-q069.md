---
id: calc1-notes-varberg-calculus-c0431-q069
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 69
question_label: 'Problem Set 8.2 #27'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q069.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q229
- calc1-notes-varberg-calculus-c0431-q226
duplicate_of: calc1-notes-varberg-calculus-c0431-q229
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0^+} (\sin x)^x$$

## Hint

This is a $0^0$ form. Take logarithms: $\ln y = x\ln(\sin x)$.

## Solution

Let $y=(\sin x)^x$, so $\ln y=x\ln(\sin x)$. Since $\sin x\sim x$, $\ln(\sin x)=\ln x+\ln(\sin x/x)\sim \ln x$, and $x\ln x\to 0$. Thus $\ln y\to 0$ and

$$\lim_{x\to 0^+}(\sin x)^x=e^0=\boxed{1}.$$
