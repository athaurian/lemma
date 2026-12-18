---
id: calc1-notes-varberg-calculus-c0399-q107
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 18
question_label: '18'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q107.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q113
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q113
- calc1-notes-varberg-calculus-c0399-q112
- calc1-notes-varberg-calculus-c0399-q111
- calc1-notes-varberg-calculus-c0399-q110
- calc1-notes-varberg-calculus-c0399-q109
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int \frac{\sqrt{16-3t^2}}{t}\,dt$ (b) $\int \frac{\sqrt{16-3t^6}}{t}\,dt$

## Hint

Substitute $u = \sqrt{16-3t^2}$ in (a) and $w = t^2$ in (b).

## Solution

(a) With $u = \sqrt{16-3t^2}$: $\int\left(1+\frac{16}{u^2-16}\right)du = u+2\ln\left|\frac{u-4}{u+4}\right|+C = \boxed{\sqrt{16-3t^2}+2\ln\frac{4-\sqrt{16-3t^2}}{4+\sqrt{16-3t^2}}+C}$. (b) With $w = t^2$, $\frac{dt}{t} = \frac{dw}{2w}$: the result is $\boxed{\frac{1}{2}\left[\sqrt{16-3w^2}+2\ln\frac{4-\sqrt{16-3w^2}}{4+\sqrt{16-3w^2}}\right]+C}$ with $w = t^2$.
