---
id: calc1-notes-varberg-calculus-c0399-q110
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 21
question_label: '21'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q110.py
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

(a) $\int \frac{dt}{2t^2+2t-3}$ (b) $\int \frac{dt}{2t^2+3t-5}$

## Hint

Both are $\int\frac{dt}{2(t-r_1)(t-r_2)}$: complete the square in (a) and factor in (b).

## Solution

(a) $2t^2+2t-3 = 2\left((t+\frac12)^2-\frac74\right)$, so the integral is $\frac{1}{2}\cdot\frac{1}{2\sqrt{7}/2}\ln\left|\frac{t+1/2-\sqrt7/2}{t+1/2+\sqrt7/2}\right|+C = \boxed{\frac{\sqrt7}{14}\ln\left|\frac{2t+1-\sqrt7}{2t+1+\sqrt7}\right|+C}$. (b) $2t^2+3t-5 = (2t+5)(t-1)$, and $\frac{1}{(2t+5)(t-1)} = \frac{1}{7}\left(\frac{1}{t-1}-\frac{2}{2t+5}\right)$, so the integral is $\boxed{\frac{1}{7}\ln|t-1|-\frac{1}{7}\ln|2t+5|+C}$.
