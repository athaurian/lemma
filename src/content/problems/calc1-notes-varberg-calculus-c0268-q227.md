---
id: "calc1-notes-varberg-calculus-c0268-q227"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q227.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-\pi/2}^{\pi/2}x^2\sin^2\left(x^3\right)\cos\left(x^3\right)dx$$

## Hint

Let $u = \sin\left(x^3\right)$, so $du = 3x^2\cos\left(x^3\right)dx$.

## Solution

With $u = \sin\left(x^3\right)$, the limits become $\sin\left(-\frac{\pi^3}{8}\right)$ and $\sin\left(\frac{\pi^3}{8}\right)$:

$$\int x^2\sin^2\left(x^3\right)\cos\left(x^3\right)dx = \frac13\int u^2du = \frac{u^3}{9}.$$

Because $\sin$ is odd, the two endpoint values are opposite, so the result is

$$\boxed{\frac{2}{9}\sin^3\left(\frac{\pi^3}{8}\right)}.$$
