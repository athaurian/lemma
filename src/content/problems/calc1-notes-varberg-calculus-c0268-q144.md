---
id: "calc1-notes-varberg-calculus-c0268-q144"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 39
question_label: "39"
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

Let $F(x) = \int_0^x\left(t^4+1\right)dt$.

(a) Find $F(0)$.

(b) Let $y = F(x)$. Apply the First Fundamental Theorem of Calculus to obtain $dy/dx = F'(x) = x^4+1$. Solve the differential equation $dy/dx = x^4+1$.

(c) Find the solution to this differential equation that satisfies $y = F(0)$ when $x = 0$.

(d) Show that $\int_0^1\left(x^4+1\right)dx = \frac65$.

## Hint

The general antiderivative is $\frac{x^5}{5}+x+C$, and $F(0)$ fixes $C$.

## Solution

(a) $F(0) = \int_0^0 (t^4+1)\,dt = \boxed{0}$.

(b) $y = \boxed{\frac{x^5}{5}+x+C}$.

(c) Since $y(0) = F(0) = 0$, we get $C = 0$, so $y = \boxed{\frac{x^5}{5}+x}$.

(d) $\int_0^1\left(x^4+1\right)dx = \frac15+1 = \boxed{\frac65}$, which agrees with (c) evaluated at $x = 1$.

## Rubric Notes

Official answer key: (a) $0$. (b) $\frac15 x^5+x+C$. (c) $\frac15 x^5+x$. (d) $\frac65$.
