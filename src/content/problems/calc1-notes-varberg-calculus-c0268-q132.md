---
id: "calc1-notes-varberg-calculus-c0268-q132"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing, and (b) concave up.

$$f(x) = \int_0^x\frac{s}{\sqrt{1+s^2}}\,ds$$

## Hint

By the First Fundamental Theorem, $f'(x)$ is the integrand at $s = x$, and $f''(x)$ is its derivative.

## Solution

$$f'(x) = \frac{x}{\sqrt{1+x^2}} > 0 \text{ for } x > 0,$$

so $f$ is increasing on $\boxed{[0,\infty)}$. Differentiating,

$$f''(x) = \frac{1}{\left(1+x^2\right)^{3/2}} > 0,$$

so $f$ is concave up on $\boxed{(0,\infty)}$.

## Rubric Notes

Official answer key: increasing on $[0,\infty)$ and concave up on $(0,\infty)$.
