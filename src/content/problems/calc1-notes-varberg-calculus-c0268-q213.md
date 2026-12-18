---
id: "calc1-notes-varberg-calculus-c0268-q213"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q213.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^{\pi/2}\sin^2 3x\cos 3x\,dx$$

## Hint

Let $u = \sin 3x$, so $du = 3\cos 3x\,dx$.

## Solution

With $u = \sin 3x$, the limits become $0$ and $\sin\frac{3\pi}{2} = -1$:

$$\int_0^{\pi/2}\sin^2 3x\cos 3x\,dx = \frac13\int_0^{-1}u^2du = \frac13\left[\frac{u^3}{3}\right]_0^{-1} = \boxed{-\frac19}.$$
