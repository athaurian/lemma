---
id: calc1-notes-varberg-calculus-c0399-q059
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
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
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q059.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^6}{(x-2)^2(1-x)^5}\,dx$

## Hint

The denominator is $(x-2)^2\cdot(-(x-1))^5$, so the decomposition uses powers of $x-1$ and $x-2$ up to 5 and 2.

## Solution

Decompose: $\frac{x^6}{(x-2)^2(x-1)^5} = \frac{128}{x-2}-\frac{64}{(x-2)^2}-\frac{129}{x-1}-\frac{72}{(x-1)^2}-\frac{30}{(x-1)^3}-\frac{8}{(x-1)^4}-\frac{1}{(x-1)^5}$ (the sign of the $(1-x)^5$ factor is absorbed). Hence the integral is $\boxed{128\ln|x-2|+\frac{64}{x-2}-129\ln|x-1|+\frac{72}{x-1}+\frac{15}{(x-1)^2}+\frac{8}{3(x-1)^3}+\frac{1}{4(x-1)^4}+C}$.
