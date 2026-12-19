---
id: calc1-notes-varberg-calculus-c0399-q089
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 54
question_label: '54'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q089.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_{\pi/6}^{\pi/2} \frac{\cos x\,dx}{\sin^2 x(\sin x+1)^2}$

## Hint

Substitute $u = \sin x$, then decompose $\frac{1}{u^2(u+1)^2}$.

## Solution

With $u = \sin x$, $du = \cos x\,dx$ and the limits are $1/2$ and $1$. Now $\frac{1}{u^2(u+1)^2} = -\frac{2}{u}+\frac{1}{u^2}+\frac{2}{u+1}+\frac{1}{(u+1)^2}$, so $\int\left[-\frac{2}{u}+\frac{1}{u^2}+\frac{2}{u+1}+\frac{1}{(u+1)^2}\right]du = -2\ln u-\frac{1}{u}+2\ln(u+1)-\frac{1}{u+1}$. Evaluating from $1/2$ to $1$: $\left(2\ln 2-\frac{3}{2}\right)-\left(2\ln 2+\frac{8}{3}-2\ln\frac{3}{2}\right) = \boxed{\frac{7}{6}-2\ln\frac{3}{2}}$.
