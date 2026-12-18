---
id: "calc1-notes-varberg-calculus-c0268-q23"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Use Special Sum Formulas 1-4 to find the sum.

$$\sum_{i=1}^{n}\left(2i^2-3i+1\right)$$

## Hint

Apply the formulas for $\sum i^2$, $\sum i$ and $\sum 1$, then simplify.

## Solution

$$\sum_{i=1}^{n}\left(2i^2-3i+1\right) = 2\cdot\frac{n(n+1)(2n+1)}{6} - 3\cdot\frac{n(n+1)}{2} + n.$$

Factor out $n$ and compute over the common denominator $6$:

$$n\left[\frac{2(n+1)(2n+1)-9(n+1)+6}{6}\right] = n\left[\frac{4n^2+6n+2-9n-3}{6}\right] = \frac{n\left(4n^2-3n-1\right)}{6} = \boxed{\frac{4n^3-3n^2-n}{6}}.$$

## Rubric Notes

Official answer key: $\frac{4n^3-3n^2-n}{6}$.
