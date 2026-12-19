---
id: calc1-notes-varberg-calculus-c0414-q56
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 46
question_label: Sample Test Problem 46
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q56.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q272
---

## Problem

The region under the curve
$$y = \frac{1}{x^2+5x+6}$$
from $x = 0$ to $x = 3$ is rotated about the $x$-axis. Compute the volume of the solid that is generated.

## Hint

Use disks, $V = \pi\int_0^3 y^2\,dx$, with $\frac{1}{x^2+5x+6} = \frac{1}{x+2}-\frac{1}{x+3}$.

## Solution

Since $x^2+5x+6 = (x+2)(x+3)$,
$$y = \frac{1}{x+2}-\frac{1}{x+3}.$$
Then
$$y^2 = \frac{1}{(x+2)^2} - \frac{2}{(x+2)(x+3)} + \frac{1}{(x+3)^2} = \frac{1}{(x+2)^2} - 2\left(\frac{1}{x+2}-\frac{1}{x+3}\right) + \frac{1}{(x+3)^2}.$$
An antiderivative is
$$-\frac{1}{x+2} - 2\ln\frac{x+2}{x+3} - \frac{1}{x+3}.$$
Evaluating from $0$ to $3$,
$$\int_0^3 y^2\,dx = \left(-\frac{1}{5}-2\ln\frac{5}{6}-\frac{1}{6}\right) - \left(-\frac{1}{2}-2\ln\frac{2}{3}-\frac{1}{3}\right) = \frac{7}{15} - 2\ln\frac{5}{4}.$$
So
$$V = \boxed{\pi\left(\frac{7}{15} - 2\ln\frac{5}{4}\right)} \approx 0.0641.$$
