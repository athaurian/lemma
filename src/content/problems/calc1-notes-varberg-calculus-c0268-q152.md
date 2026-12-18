---
id: "calc1-notes-varberg-calculus-c0268-q152"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Use a graphing calculator to graph the integrand. Then use the Boundedness Property (Theorem C) to find a lower bound and an upper bound for the definite integral.

$$\int_{4\pi}^{8\pi}\left(5+\frac{1}{20}\sin^2 x\right)dx$$

## Hint

On the whole real line the integrand lies between $5$ and $5.05$.

## Solution

Since $0 \le \sin^2 x \le 1$, the integrand lies between $5$ and $5+\frac{1}{20} = \frac{101}{20}$. The interval has length $4\pi$, so the Boundedness Property gives

$$\boxed{20\pi \le \int_{4\pi}^{8\pi}\left(5+\frac{1}{20}\sin^2 x\right)dx \le \frac{101}{5}\pi}.$$

## Rubric Notes

Official answer key: lower bound $20\pi$, upper bound $\frac{101\pi}{5}$.
