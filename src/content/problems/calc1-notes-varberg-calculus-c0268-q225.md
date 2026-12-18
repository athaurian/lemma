---
id: "calc1-notes-varberg-calculus-c0268-q225"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q225.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-\pi/2}^{\pi/2}\cos u\cos\left(\pi\sin u\right)du$$

## Hint

Let $v = \sin u$, so $dv = \cos u\,du$ and the limits become $-1$ and $1$.

## Solution

$$\int_{-\pi/2}^{\pi/2}\cos u\cos\left(\pi\sin u\right)du = \int_{-1}^{1}\cos(\pi v)\,dv = \left[\frac{\sin(\pi v)}{\pi}\right]_{-1}^{1} = \boxed{0},$$

since $\sin\pi = \sin(-\pi) = 0$.
