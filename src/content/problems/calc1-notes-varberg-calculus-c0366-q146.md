---
id: calc1-notes-varberg-calculus-c0366-q146
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 19
question_label: Review & Preview Problem 19
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q146.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0366-q147
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q147
---

## Problem

Evaluate $\sqrt{a^2-x^2}$ when $x = a\sin t$, if $-\pi/2 \le t \le \pi/2$.

## Hint

On $[-\pi/2,\pi/2]$, $\cos t \ge 0$.

## Solution

Substituting $x = a\sin t$,
$$\sqrt{a^2-x^2} = \sqrt{a^2-a^2\sin^2t} = \sqrt{a^2\cos^2t} = a|\cos t| = \boxed{a\cos t},$$
because $\cos t \ge 0$ on $[-\pi/2,\pi/2]$ (taking $a>0$).
