---
id: "calc1-notes-varberg-calculus-c0268-q104"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q104.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 285 / book p. 280)"
---

## Problem

Using a computer algebra system, evaluate the 10-subinterval Riemann sums using left end point, right end point, and midpoint evaluations.

$$\int_{1}^{3}\frac{1}{x^2}\,dx$$

## Hint

With $n = 10$ and $\Delta x = 0.2$, evaluate $\frac{1}{x^2}$ at the left, right and midpoint points of each subinterval.

## Solution

With $\Delta x = 0.2$:

Left: $0.2\displaystyle\sum_{i=0}^{9}\frac{1}{(1+0.2i)^2} \approx \boxed{0.7619}$.

Right: $0.2\displaystyle\sum_{i=1}^{10}\frac{1}{(1+0.2i)^2} \approx \boxed{0.5841}$.

Midpoint: $0.2\displaystyle\sum_{i=0}^{9}\frac{1}{(1.1+0.2i)^2} \approx \boxed{0.6635}$.

The exact value is $\frac23 \approx 0.6667$, so the midpoint sum is the most accurate.
