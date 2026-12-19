---
id: calc1-notes-varberg-calculus-c0414-q63
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 53
question_label: Sample Test Problem 53
points: null
language: en
topics:
- integral-applications
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q63.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q279
---

## Problem

Find the length of the segment of the curve $y = \ln(\sin x)$ from $x = \pi/6$ to $x = \pi/3$.

## Hint

$1+(y')^2 = 1+\cot^2 x = \csc^2 x$, so the length is $\int \csc x\,dx$.

## Solution

Since $y' = \cot x$,
$$L = \int_{\pi/6}^{\pi/3}\sqrt{1+\cot^2 x}\,dx = \int_{\pi/6}^{\pi/3}\csc x\,dx = \Bigl[\ln|\csc x-\cot x|\Bigr]_{\pi/6}^{\pi/3}.$$
Now $\csc x-\cot x = \tan\frac{x}{2}$, so
$$L = \ln\tan\frac{\pi}{6} - \ln\tan\frac{\pi}{12} = \ln\frac{1/\sqrt3}{2-\sqrt3} = \ln\frac{2+\sqrt3}{\sqrt3} = \boxed{\ln\left(\frac{2}{\sqrt3}+1\right)} \approx 0.7676.$$
