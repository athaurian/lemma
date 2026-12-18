---
id: "calc1-notes-varberg-calculus-c0268-q206"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
audit_notes:
  - "The printed limits and the official answer could not be reconciled; the upper limit is printed as 1."
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-1}^{1}(t+2)^2\,dt$$

## Hint

Expand the square, or substitute $u = t+2$.

## Solution

With $u = t+2$, the limits become $1$ and $3$:

$$\int_{-1}^{1}(t+2)^2dt = \int_1^3 u^2du = \left[\frac{u^3}{3}\right]_1^3 = \frac{27-1}{3} = \boxed{\frac{26}{3}}.$$

## Rubric Notes

Official answer key: $45$.

[Verification Note: The key value $45$ does not match $\frac{26}{3}$ for the printed limits $-1$ and $1$. It would match neither $\int_{-1}^2$ ($=21$) nor $\int_{-1}^3$ ($=\frac{124}{3}$), so the discrepancy is unresolved.]
