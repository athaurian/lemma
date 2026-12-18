---
id: calc1-notes-varberg-calculus-c0399-q102
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q102.py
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
- calc1-notes-varberg-calculus-c0399-q107
- calc1-notes-varberg-calculus-c0399-q106
- calc1-notes-varberg-calculus-c0399-q105
- calc1-notes-varberg-calculus-c0399-q104
- calc1-notes-varberg-calculus-c0399-q103
---

## Problem

(a) $\int x\sqrt{3x+1}\,dx$ (b) $\int e^x\sqrt{3e^x+1}\,dx$

## Hint

Both use $u = 3x+1$ and $u = 3e^x+1$.

## Solution

(a) With $u = 3x+1$: $\frac{1}{9}\int(u-1)u^{1/2}du = \frac{2}{45}u^{5/2}-\frac{2}{27}u^{3/2}+C = \boxed{\frac{2}{135}(3x+1)^{3/2}(9x-2)+C}$. (b) With $u = 3e^x+1$, $du = 3e^xdx$: $\frac{1}{3}\int u^{1/2}du = \frac{2}{9}u^{3/2}+C = \boxed{\frac{2}{9}(3e^x+1)^{3/2}+C}$.
