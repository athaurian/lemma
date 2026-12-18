---
id: "calc1-notes-varberg-calculus-c0268-q153"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q153.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Use a graphing calculator to graph the integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for the definite integral.

$$\int_{0.2}^{0.4}\left(0.002+0.0001\cos^2 x^2\right)dx$$

## Hint

The integrand lies between $0.002$ and $0.0021$.

## Solution

Since $0 \le \cos^2 x^2 \le 1$, the integrand lies between $0.002$ and $0.0021$. The interval has length $0.2$, so

$$\boxed{0.0004 \le \int_{0.2}^{0.4}\left(0.002+0.0001\cos^2 x^2\right)dx \le 0.00042}.$$
