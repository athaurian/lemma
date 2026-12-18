---
id: "calc1-notes-varberg-calculus-c0268-q102"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.2"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps52"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q102.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 285 / book p. 280)"
---

## Problem

Using a computer algebra system, evaluate the 10-subinterval Riemann sums using left end point, right end point, and midpoint evaluations.

$$\int_{0}^{1}\tan x\,dx$$

## Hint

With $n = 10$ and $\Delta x = 0.1$, evaluate $\tan$ at the left, right and midpoint points of each subinterval.

## Solution

With $\Delta x = 0.1$:

Left: $0.1\displaystyle\sum_{i=0}^{9}\tan(0.1i) \approx \boxed{0.5398}$.

Right: $0.1\displaystyle\sum_{i=1}^{10}\tan(0.1i) \approx \boxed{0.6955}$.

Midpoint: $0.1\displaystyle\sum_{i=0}^{9}\tan(0.05+0.1i) \approx \boxed{0.6146}$.

The exact value is $\ln(\sec 1) \approx 0.6156$, so the midpoint sum is the most accurate of the three.
