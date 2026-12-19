---
id: calc1-notes-varberg-calculus-c0399-q275
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems'
paper_slug: calc1-notes-varberg-calculus-c0399-7-9-sample
question_number: 49
question_label: '49'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q275.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q59
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q59
---

## Problem

Find the volume when the region created by the $x$-axis, $y$-axis, the curve $y = 2(e^x-1)$ and the curve $x = \ln 3$ is revolved about the line $x = \ln 3$.

## Hint

Use cylindrical shells centered on the line $x = \ln 3$. The shell at $x$ has radius $\ln 3 - x$ and height $2(e^x-1)$.

## Solution

The region runs from $x = 0$ to $x = \ln 3$, so

$$V = 2\pi\int_0^{\ln 3} (\ln 3 - x)\cdot 2(e^x-1)\,dx = 4\pi\int_0^{\ln 3} (\ln 3 - x)(e^x-1)\,dx.$$

With $a = \ln 3$, $\int (a-x)e^x\,dx = e^x(a-x+1)$ and $\int (a-x)\,dx = \frac{(a-x)^2}{2}$, so

$$\int_0^{a} (a-x)(e^x-1)\,dx = \left[e^x(a-x+1) + \frac{(a-x)^2}{2}\right]_0^{a} = 3 - (a+1) - \frac{a^2}{2} = 2 - \ln 3 - \frac{(\ln 3)^2}{2}.$$

So

$$V = \boxed{4\pi\left(2 - \ln 3 - \frac{(\ln 3)^2}{2}\right)}.$$
