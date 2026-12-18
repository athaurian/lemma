---
id: calc1-notes-varberg-calculus-c0399-q103
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 14
question_label: '14'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q103.py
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
- calc1-notes-varberg-calculus-c0399-q102
---

## Problem

(a) $\int 2t\sqrt{3-4t}\,dt$ (b) $\int \cos t\sqrt{3-4\cos t}\,\sin t\,dt$

## Hint

Substitute $u = 3-4t$ and $u = 3-4\cos t$.

## Solution

(a) With $u = 3-4t$: $-\frac{1}{8}\int(3-u)u^{1/2}du = \boxed{-\frac{(3-4t)^{3/2}(2t+1)}{10}+C}$. (b) With $u = 3-4\cos t$, $du = 4\sin t\,dt$: $\frac{1}{16}\int(3-u)u^{1/2}du = \boxed{\frac{(3-4\cos t)^{3/2}(2\cos t+1)}{20}+C}$.
