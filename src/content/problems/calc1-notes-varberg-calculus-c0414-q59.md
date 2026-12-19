---
id: calc1-notes-varberg-calculus-c0414-q59
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 49
question_label: Sample Test Problem 49
points: null
language: en
topics:
- integral-applications
- definite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q59.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q275
---

## Problem

Find the volume when the region created by the $x$-axis, $y$-axis, the curve $y = 2(e^x-1)$ and the curve $x = \ln 3$ is revolved about the line $x = \ln 3$.

## Hint

Use shells centered on the axis $x = \ln 3$, with radius $\ln 3 - x$ and height $2(e^x-1)$.

## Solution

The region is $0\le x\le \ln 3$, $0\le y\le 2(e^x-1)$. A shell at distance $\ln 3 - x$ from the axis has height $2(e^x-1)$, so
$$V = 2\pi\int_0^{\ln 3} (\ln 3 - x)\cdot 2(e^x-1)\,dx = 4\pi\int_0^{\ln 3}(\ln 3-x)(e^x-1)\,dx.$$
An antiderivative is
$$\ln 3\,e^x - \ln 3\,x - e^x(x-1) + \frac{x^2}{2} = e^x(\ln 3 - x + 1) - \ln 3\,x + \frac{x^2}{2}.$$
At $x = \ln 3$ this equals $3(1) - (\ln 3)^2 + \frac{(\ln 3)^2}{2} = 3 - \frac{(\ln 3)^2}{2}$. At $x = 0$ it equals $\ln 3 + 1$. So
$$\int_0^{\ln 3}(\ln 3-x)(e^x-1)\,dx = 2 - \ln 3 - \frac{(\ln 3)^2}{2}$$
and
$$V = \boxed{4\pi\left(2 - \ln 3 - \frac{(\ln 3)^2}{2}\right)} \approx 3.743.$$
