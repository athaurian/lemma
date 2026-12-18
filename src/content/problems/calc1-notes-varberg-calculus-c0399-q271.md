---
id: "calc1-notes-varberg-calculus-c0399-q271"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q271.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of the curve $y = \dfrac{x^2}{16}$ from $x = 0$ to $x = 4$.

## Hint

Use $L = \int_0^4 \sqrt{1+(y')^2}\,dx$ with $y' = \dfrac{x}{8}$, then substitute $x = 8\tan\theta$.

## Solution

$$L = \int_0^4 \sqrt{1+\frac{x^2}{64}}\,dx.$$

With $x = 8\tan\theta$ (so $dx = 8\sec^2\theta\,d\theta$), the limits run from $0$ to $\arctan\dfrac12$:

$$L = 8\int_0^{\arctan(1/2)} \sec^3\theta\,d\theta = 4\Big[\sec\theta\tan\theta + \ln|\sec\theta+\tan\theta|\Big]_0^{\arctan(1/2)}.$$

At $\tan\theta = \dfrac12$ we have $\sec\theta = \dfrac{\sqrt5}{2}$, so

$$L = 4\left(\frac{\sqrt5}{4} + \ln\frac{\sqrt5+1}{2}\right) = \boxed{\sqrt5 + 4\ln\frac{\sqrt5+1}{2}}.$$
