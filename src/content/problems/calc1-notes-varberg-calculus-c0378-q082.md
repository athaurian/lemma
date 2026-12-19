---
id: calc1-notes-varberg-calculus-c0378-q082
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 24
question_label: '24'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q082.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_{\pi/6}^{\pi/4} x\sec^2 x\,dx$

## Hint

Parts with $u = x$, $dv = \sec^2 x\,dx$.

## Solution

With $u = x$, $dv = \sec^2 x\,dx$: $du = dx$, $v = \tan x$, so $\int x\sec^2 x\,dx = x\tan x + \ln|\cos x| + C$. Hence $\left[x\tan x + \ln\cos x\right]_{\pi/6}^{\pi/4} = \boxed{\frac{\pi}{4} - \frac{\pi\sqrt{3}}{18} + \ln\frac{\sqrt{6}}{3}}$.
