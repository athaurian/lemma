---
id: calc1-notes-varberg-calculus-c0399-q113
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 24
question_label: '24'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q113.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q112
- calc1-notes-varberg-calculus-c0399-q111
- calc1-notes-varberg-calculus-c0399-q110
- calc1-notes-varberg-calculus-c0399-q109
- calc1-notes-varberg-calculus-c0399-q108
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int \frac{dz}{z\sqrt{5-4z}}$ (b) $\int \frac{\sin x}{\cos x\sqrt{5-4\cos x}}\,dx$

## Hint

Substitute $u = \sqrt{5-4z}$ in (a) and $u = \sqrt{5-4\cos x}$ in (b).

## Solution

(a) With $u = \sqrt{5-4z}$, $z = \frac{5-u^2}{4}$ and $dz = -\frac{u}{2}du$: $\int\frac{-2\,du}{5-u^2} = \boxed{\frac{1}{\sqrt5}\ln\left|\frac{\sqrt5-u}{\sqrt5+u}\right|+C}$ with $u=\sqrt{5-4z}$. (b) With $u = \sqrt{5-4\cos x}$, $du = \frac{2\sin x}{u}dx$: the integral is $\frac{1}{2}\int\frac{2\,du}{5-u^2}$, giving $\boxed{\frac{1}{2\sqrt5}\ln\left|\frac{\sqrt5+u}{\sqrt5-u}\right|+C}$ with $u=\sqrt{5-4\cos x}$.
