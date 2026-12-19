---
id: calc1-notes-varberg-calculus-c0399-q071
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 36
question_label: '36'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q071.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sin t\,(4\cos^2 t-1)}{\cos t\,(1+2\cos^2 t+\cos^4 t)}\,dt$

## Hint

Substitute $u = \cos t$, noting $1+2u^2+u^4 = (1+u^2)^2$.

## Solution

With $u = \cos t$, $du = -\sin t\,dt$ and $1+2\cos^2 t+\cos^4 t = (1+\cos^2 t)^2$, so the integral is $-\int\frac{4u^2-1}{u(1+u^2)^2}\,du = -\int\left(\frac{1}{u}-\frac{u}{u^2+1}-\frac{5u}{(u^2+1)^2}\right)du = -\ln|u|+\frac{1}{2}\ln(u^2+1)+\frac{5}{2(u^2+1)}+C$. Hence it is $\boxed{\ln|\cos t|-\frac{1}{2}\ln(1+\cos^2 t)+\frac{5}{2(1+\cos^2 t)}+C}$.
