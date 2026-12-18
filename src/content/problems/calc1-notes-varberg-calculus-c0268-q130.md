---
id: "calc1-notes-varberg-calculus-c0268-q130"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Find $G'(x)$.

$$G(x) = \int_{-x^2}^{x}\frac{t^2}{1+t^2}\,dt$$

Hint: $\displaystyle\int_{-x^2}^{x} = \int_{-x^2}^{0}+\int_{0}^{x}$.

## Hint

Split the integral at $0$ and apply the chain rule to each limit.

## Solution

Write $G(x) = \int_{-x^2}^{0}\frac{t^2}{1+t^2}\,dt + \int_0^x\frac{t^2}{1+t^2}\,dt$. Then

$$G'(x) = -\frac{x^4}{1+x^4}\cdot(-2x) + \frac{x^2}{1+x^2} = \boxed{\frac{2x^5}{1+x^4}+\frac{x^2}{1+x^2}}.$$

## Rubric Notes

Official answer key: $\frac{2x^5}{1+x^4}+\frac{x^2}{1+x^2}$.
