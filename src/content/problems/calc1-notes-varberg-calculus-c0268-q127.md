---
id: "calc1-notes-varberg-calculus-c0268-q127"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q127.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
---

## Problem

Find $G'(x)$.

$$G(x) = \int_1^x xt\,dt \qquad \text{(Be careful.)}$$

## Hint

The variable $x$ appears both in the limit and inside the integrand. Pull it out before differentiating.

## Solution

$$G(x) = x\int_1^x t\,dt = x\cdot\frac{x^2-1}{2} = \frac{x^3-x}{2}.$$

Differentiating,

$$G'(x) = \boxed{\frac{3x^2-1}{2}}.$$
