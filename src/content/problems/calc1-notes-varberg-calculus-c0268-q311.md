---
id: "calc1-notes-varberg-calculus-c0268-q311"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 60
question_label: "60"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Varberg.pdf (PDF p. 313 / book p. 308)"
---

## Problem

Prove the Symmetry Theorem for the case of odd functions.

## Hint

Split $\int_{-a}^{a}$ at $0$ and substitute $x = -u$ in the part over $[-a,0]$.

## Solution

Let $f$ be odd, so $f(-x) = -f(x)$. Then

$$\int_{-a}^{a}f(x)\,dx = \int_{-a}^{0}f(x)\,dx+\int_0^{a}f(x)\,dx.$$

In the first integral substitute $x = -u$, $dx = -du$:

$$\int_{-a}^{0}f(x)\,dx = \int_{a}^{0}f(-u)(-du) = \int_0^a f(-u)\,du = -\int_0^a f(u)\,du.$$

This cancels the second integral, so $\int_{-a}^{a}f(x)\,dx = 0$.
