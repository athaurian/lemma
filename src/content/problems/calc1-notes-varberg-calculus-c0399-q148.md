---
id: calc1-notes-varberg-calculus-c0399-q148
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 3
question_label: '3'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q148.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q177
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q177
- calc1-notes-varberg-calculus-c0399-q176
- calc1-notes-varberg-calculus-c0399-q175
- calc1-notes-varberg-calculus-c0399-q174
- calc1-notes-varberg-calculus-c0399-q079
- calc1-notes-varberg-calculus-c0399-q078
- calc1-notes-varberg-calculus-c0399-q077
- calc1-notes-varberg-calculus-c0399-q076
---

## Problem

$(1-x^2)\frac{dy}{dx}+xy=ax$, $|x|<1$

## Hint

Divide by $1-x^2$: the integrating factor is $e^{\int x/(1-x^2)dx} = (1-x^2)^{-1/2}$.

## Solution

With integrating factor $\frac{1}{\sqrt{1-x^2}}$: $\left(\frac{y}{\sqrt{1-x^2}}\right)^{\prime} = \frac{ax}{(1-x^2)^{3/2}}$, so $\frac{y}{\sqrt{1-x^2}} = \frac{a}{\sqrt{1-x^2}}+C$ and $y = \boxed{a+C\sqrt{1-x^2}}$.
