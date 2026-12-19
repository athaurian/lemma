---
id: calc1-notes-varberg-calculus-c0399-q272
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems'
paper_slug: calc1-notes-varberg-calculus-c0399-7-9-sample
question_number: 46
question_label: '46'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q272.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q56
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q56
---

## Problem

The region under the curve

$$y = \frac{1}{x^2+5x+6}$$

from $x = 0$ to $x = 3$ is rotated about the $x$-axis. Compute the volume of the solid that is generated.

## Hint

Since $x^2+5x+6 = (x+2)(x+3)$, use partial fractions on $\dfrac{1}{(x+2)^2(x+3)^2}$.

## Solution

$$V = \pi\int_0^3 \frac{dx}{(x+2)^2(x+3)^2}.$$

The partial fraction decomposition is

$$\frac{1}{(x+2)^2(x+3)^2} = -\frac{2}{x+2} + \frac{1}{(x+2)^2} + \frac{2}{x+3} + \frac{1}{(x+3)^2}.$$

Then

$$V = \pi\left[-2\ln(x+2) - \frac{1}{x+2} + 2\ln(x+3) - \frac{1}{x+3}\right]_0^3 = \boxed{\pi\left(\frac{7}{15} - 2\ln\frac54\right)}.$$
