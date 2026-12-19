---
id: calc1-notes-varberg-calculus-c0378-q100
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 42
question_label: '42'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q100.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int e^{at}\sin t\,dt$

## Hint

Apply parts twice and solve for the integral.

## Solution

With $u = \sin t$, $dv = e^{at}dt$: $I = \frac{e^{at}\sin t}{a} - \frac{1}{a}\int e^{at}\cos t\,dt$. Applying parts again gives $I = \frac{e^{at}\sin t}{a} - \frac{e^{at}\cos t}{a^2} - \frac{1}{a^2}I$, so $I = \boxed{\frac{e^{at}(a\sin t - \cos t)}{a^2+1} + C}$.
