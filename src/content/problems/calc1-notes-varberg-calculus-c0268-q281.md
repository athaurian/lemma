---
id: "calc1-notes-varberg-calculus-c0268-q281"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q281.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Use a graphing calculator to plot the graph of the integrand. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_0^2\left(3+\sin\left(x^2\right)\right)dx$$

## Hint

Split the integral into $\int_0^2 3\,dx + \int_0^2\sin\left(x^2\right)dx$ and estimate the second numerically.

## Solution

$$\int_0^2\left(3+\sin\left(x^2\right)\right)dx = 6+\int_0^2\sin\left(x^2\right)dx.$$

A numerical estimate of $\int_0^2\sin\left(x^2\right)dx$ is about $0.804$, so the integral is about

$$\boxed{6.80}.$$
