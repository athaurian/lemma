---
id: "calc1-notes-varberg-calculus-c0268-q280"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q280.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p: 311 / book p. 306)"
---

## Problem

Use a graphing calculator to plot the graph of the integrand. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_0^{2\pi}\left(5+\sin x\right)^4 dx$$

## Hint

Average the fourth power over a full period, using that the averages of $\sin x$, $\sin^2 x$, $\sin^3 x$ and $\sin^4 x$ are $0, \frac12, 0, \frac38$.

## Solution

Expanding,

$$\left(5+\sin x\right)^4 = 625+500\sin x+150\sin^2 x+20\sin^3 x+\sin^4 x.$$

Over a full period the averages are $0, 0, \frac12\cdot 150, 0, \frac38$, so the average value is $625+75+\frac38 = 700.375$ and

$$\int_0^{2\pi}\left(5+\sin x\right)^4 dx = 2\pi\cdot 700.375 = \boxed{1400.75\pi} \approx 4400.6.$$
