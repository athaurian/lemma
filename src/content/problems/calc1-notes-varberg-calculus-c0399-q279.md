---
id: calc1-notes-varberg-calculus-c0399-q279
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems'
paper_slug: calc1-notes-varberg-calculus-c0399-7-9-sample
question_number: 53
question_label: '53'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q279.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q63
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q63
---

## Problem

Find the length of the segment of the curve $y = \ln(\sin x)$ from $x = \pi/6$ to $x = \pi/3$.

## Hint

$y' = \cot x$ and $1+\cot^2 x = \csc^2 x$.

## Solution

$$L = \int_{\pi/6}^{\pi/3}\sqrt{1+\cot^2 x}\,dx = \int_{\pi/6}^{\pi/3}\csc x\,dx.$$

Since $\int \csc x\,dx = \ln\left|\tan\dfrac{x}{2}\right|$,

$$L = \left[\ln\left|\tan\frac{x}{2}\right|\right]_{\pi/6}^{\pi/3} = \ln\frac{1/\sqrt3}{2-\sqrt3} = \boxed{\ln(2+\sqrt3) - \frac12\ln 3}.$$
