---
id: calc1-notes-varberg-calculus-c0431-q082
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 82
question_label: 'Problem Set 8.2 #40'
points: null
language: en
topics:
- definite-integrals
- limits-and-continuity
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q082.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q023
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 1^+} \frac{\displaystyle\int_1^x \sin t\,dt}{x-1}$$

## Hint

This is a $0/0$ form. Apply l'Hôpital's Rule with the Fundamental Theorem of Calculus.

## Solution

Let $F(x)=\int_1^x\sin t\,dt$, so $F(1)=0$ and $F'(x)=\sin x$. By l'Hôpital's Rule,

$$\lim_{x\to 1^+}\frac{F(x)}{x-1}=\lim_{x\to 1^+}\frac{\sin x}{1}=\boxed{\sin 1}.$$
