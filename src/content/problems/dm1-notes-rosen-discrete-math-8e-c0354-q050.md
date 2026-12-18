---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q050"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

What is wrong with this "proof"?

**"Theorem"** For every positive integer $n$, $\displaystyle\sum_{i=1}^{n} i = \left(n + \frac12\right)^2 \Big/ 2$.

**Basis Step:** The formula is true for $n = 1$.

**Inductive Step:** Suppose that $\displaystyle\sum_{i=1}^{n} i = \left(n + \frac12\right)^2 \Big/ 2$. Then $\displaystyle\sum_{i=1}^{n+1} i = \left(\displaystyle\sum_{i=1}^{n} i\right) + (n+1)$. By the inductive hypothesis, we have $\displaystyle\sum_{i=1}^{n+1} i = \left(n + \frac12\right)^2 \Big/ 2 + n + 1 = (n^2 + n + \frac14)/2 + n + 1 = (n^2 + 3n + \frac94)/2 = \left(n + \frac32\right)^2 \Big/ 2 = \left[(n+1) + \frac12\right]^2 \Big/ 2$, completing the inductive step.

## Hint

Test the basis step numerically.

## Solution

The basis step is false. For $n = 1$ the theorem claims $1 = \left(1 + \frac12\right)^2/2 = \frac98$, which is false. The algebra in the inductive step is actually correct, so the only error is the bogus basis step; without a true basis step the induction proves nothing.
