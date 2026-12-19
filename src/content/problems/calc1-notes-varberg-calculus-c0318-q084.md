---
id: calc1-notes-varberg-calculus-c0318-q084
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 3
question_label: '3'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q084.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

3. $\int_1^{\pi} \frac{y^3-9y\sin y+26y^{-1}}{y}\,dy$

## Hint

Divide by $y$ first, then integrate $9\sin y$ and $26/y^2$.

## Solution

$$\int_1^{\pi}\left(y^2-9\sin y+\frac{26}{y^2}\right)dy = \left[\frac{y^3}{3}+9\cos y-\frac{26}{y}\right]_1^{\pi} = \boxed{\frac{\pi^3}{3}-\frac{26}{\pi}-9\cos 1+\frac{50}{3}\approx 13.863}.$$
