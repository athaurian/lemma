---
id: "calc1-notes-varberg-calculus-c0414-q55"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 45
question_label: "Sample Test Problem 45"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0414-q55.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
---

## Problem

Find the length of the curve $y = x^2/16$ from $x = 0$ to $x = 4$.

## Hint

Use $L = \int_0^4\sqrt{1+(y')^2}\,dx$ with $y' = x/8$.

## Solution

Since $y' = x/8$,
$$L = \int_0^4 \sqrt{1+\frac{x^2}{64}}\,dx = \frac{1}{8}\int_0^4\sqrt{64+x^2}\,dx.$$
Using $\int\sqrt{a^2+u^2}\,du = \frac{u}{2}\sqrt{a^2+u^2}+\frac{a^2}{2}\ln\left(u+\sqrt{a^2+u^2}\right)$ with $a=8$,
$$L = \frac{1}{8}\left[\frac{x}{2}\sqrt{64+x^2} + 32\ln\left(x+\sqrt{64+x^2}\right)\right]_0^4.$$
At $x=4$, $\sqrt{64+x^2} = 4\sqrt{5}$. So
$$L = \frac{1}{8}\left[2\cdot 4\sqrt{5} + 32\ln\left(4+4\sqrt{5}\right) - 32\ln 8\right] = \boxed{\sqrt{5} + 4\ln\frac{1+\sqrt{5}}{2}} \approx 4.161.$$

## Rubric Notes

The answer key prints answers only for the integrals of Problems 1-42 (odd), so this problem has no official answer. The result was checked numerically with SymPy.
