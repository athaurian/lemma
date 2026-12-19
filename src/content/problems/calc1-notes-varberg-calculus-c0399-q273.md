---
id: calc1-notes-varberg-calculus-c0399-q273
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems'
paper_slug: calc1-notes-varberg-calculus-c0399-7-9-sample
question_number: 47
question_label: '47'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q273.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
references:
- kind: problem
  label: Problem 46
  id: calc1-notes-varberg-calculus-c0399-q272
duplicate_of: calc1-notes-varberg-calculus-c0414-q57
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q57
---

## Problem

If the region given in Problem 46 is rotated about the $y$-axis, find the volume of the solid.

## Hint

Use cylindrical shells with radius $x$ and height $\dfrac{1}{x^2+5x+6}$.

## Solution

$$V = 2\pi\int_0^3 \frac{x\,dx}{(x+2)(x+3)} = 2\pi\int_0^3\left(-\frac{2}{x+2}+\frac{3}{x+3}\right)dx.$$

Integrating,

$$V = 2\pi\Big[-2\ln(x+2)+3\ln(x+3)\Big]_0^3 = 2\pi\left(-2\ln 5 + 3\ln 6 + 2\ln 2 - 3\ln 3\right) = \boxed{2\pi\ln\frac{32}{25}}.$$
