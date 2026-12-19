---
id: calc1-notes-varberg-calculus-c0399-q074
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 39
question_label: '39'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q074.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/4} \frac{\cos u\,du}{(1-\sin^2 u)(\sin^2 u+1)^2}$

## Hint

Substitute $v = \sin u$ (the variable $u$ is the angle), so $dv = \cos u\,du$.

## Solution

With $v = \sin u$, the integral is $\int_0^{\sqrt2/2}\frac{dv}{(1-v^2)(v^2+1)^2} = \int_0^{\sqrt2/2}\left(\frac{1/8}{v+1}-\frac{1/8}{v-1}+\frac{1/4}{v^2+1}+\frac{1/2}{(v^2+1)^2}\right)dv$. Since $\int\frac{dv}{(v^2+1)^2} = \frac{v}{2(v^2+1)}+\frac{1}{2}\arctan v$, the antiderivative is $\frac{1}{8}\ln\left|\frac{v+1}{v-1}\right|+\frac{v}{4(v^2+1)}+\frac{1}{2}\arctan v$. At $v = \sqrt2/2$ this is $\boxed{\frac{1}{8}\ln(3+2\sqrt2)+\frac{\sqrt2}{12}+\frac{1}{2}\arctan\frac{\sqrt2}{2}}$, and it vanishes at $v = 0$.
