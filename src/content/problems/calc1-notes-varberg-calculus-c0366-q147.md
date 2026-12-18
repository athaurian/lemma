---
id: calc1-notes-varberg-calculus-c0366-q147
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Review & Preview
paper_slug: calc1-notes-varberg-calculus-c0366
question_number: 20
question_label: Review & Preview Problem 20
points: null
language: en
topics:
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0366-q147.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 372)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0366-q146
---

## Problem

Evaluate $\sqrt{a^2+x^2}$ when $x = a\tan t$, if $-\pi/2 < t < \pi/2$.

## Hint

Use $1+\tan^2t = \sec^2t$ and $\sec t > 0$ on the interval.

## Solution

With $x = a\tan t$,
$$\sqrt{a^2+x^2} = \sqrt{a^2(1+\tan^2t)} = \sqrt{a^2\sec^2t} = a|\sec t| = \boxed{a\sec t},$$
since $\sec t > 0$ for $-\pi/2 < t < \pi/2$ (taking $a>0$).
