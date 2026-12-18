---
id: calc1-notes-varberg-calculus-c0431-q004
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 4
question_label: 'Problem Set 8.1 #4'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q004.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q219
duplicate_of: calc1-notes-varberg-calculus-c0431-q219
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \frac{\tan^{-1} 3x}{\sin^{-1} x}$$

## Hint

The form is $0/0$. Recall $(\tan^{-1} u)' = u'/(1+u^2)$ and $(\sin^{-1} u)' = u'/\sqrt{1-u^2}$.

## Solution

The form is $0/0$. By l'Hôpital's Rule,

$$\lim_{x\to 0}\frac{\tan^{-1} 3x}{\sin^{-1} x}=\lim_{x\to 0}\frac{\dfrac{3}{1+9x^2}}{\dfrac{1}{\sqrt{1-x^2}}}=\frac{3}{1}=\boxed{3}.$$
