---
id: calc1-notes-varberg-calculus-c0399-q078
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 43
question_label: '43'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q078.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q177
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q177
- calc1-notes-varberg-calculus-c0399-q176
- calc1-notes-varberg-calculus-c0399-q175
- calc1-notes-varberg-calculus-c0399-q174
- calc1-notes-varberg-calculus-c0399-q148
- calc1-notes-varberg-calculus-c0399-q079
- calc1-notes-varberg-calculus-c0399-q077
- calc1-notes-varberg-calculus-c0399-q076
---

## Problem

$y' = 0.0003y(8000-y)$, $y(0) = 1000$

## Hint

Logistic with $k=0.0003$ and $L=8000$, then evaluate at $t=3$.

## Solution

Here $k=0.0003$, $L=8000$, $kL=2.4$ and $\frac{L-y_0}{y_0}=7$, so $y = \frac{8000}{1+7e^{-2.4t}}$. At $t=3$, $y = \boxed{\frac{8000}{1+7e^{-7.2}}} \approx 7993.9$.
