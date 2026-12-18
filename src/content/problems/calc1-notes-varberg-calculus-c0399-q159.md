---
id: calc1-notes-varberg-calculus-c0399-q159
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 14
question_label: '14'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q159.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q158
- calc1-notes-varberg-calculus-c0399-q157
- calc1-notes-varberg-calculus-c0399-q156
---

## Problem

$\sin x\frac{dy}{dx}+2y\cos x=\sin 2x$; $y=2$ when $x=\frac{\pi}{6}$.

## Hint

Divide by $\sin x$: $y^{\prime}+2y\cot x = 2\cos x$, integrating factor $\sin^2x$.

## Solution

Multiply by $\sin x$: $(\sin^2x\,y)^{\prime} = 2\sin^2x\cos x$, so $y\sin^2x = \frac{2\sin^3x}{3}+C$ and $y = \frac{2\sin x}{3}+\frac{C}{\sin^2x}$. From $y(\pi/6)=2$, $C = \frac{5}{12}$, so $y = \boxed{\frac{2\sin x}{3}+\frac{5}{12\sin^2x}}$.
