---
id: "calc1-notes-varberg-calculus-c0268-q82"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q82.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)"
---

## Problem

Evaluate the definite integral using the definition, as in Examples 3 and 4.

$$\int_{-10}^{10}\left(x^2+x\right)\,dx$$

## Hint

The linear part is odd over a symmetric interval. For the $x^2$ part use $\sum i^2$.

## Solution

By symmetry, $\int_{-10}^{10} x\,dx = 0$. For the quadratic part, with $\Delta x = \frac{20}{n}$ and right endpoints $\bar{x}_i = -10+\frac{20i}{n}$, the sum $\frac{1}{n}\sum\bar{x}_i^2 \to \int_{-10}^{10} x^2\,dx = \frac{2\cdot 1000}{3}$. Therefore

$$\int_{-10}^{10}\left(x^2+x\right)dx = \boxed{\frac{2000}{3}}.$$

Directly from the definition, $\sum_{i=1}^{n}\bar{x}_i^2\Delta x = \frac{4000}{3}\cdot\frac{(n+1)(2n+1)}{2n^2}+\dots \to \frac{2000}{3}$ after the odd term $\sum\bar{x}_i \Delta x$ contributes $0$ in the limit.
