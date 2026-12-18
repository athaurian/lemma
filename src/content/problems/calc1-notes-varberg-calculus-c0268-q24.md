---
id: "calc1-notes-varberg-calculus-c0268-q24"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q24.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Use Special Sum Formulas 1-4 to find the sum.

$$\sum_{i=1}^{n}(2i-3)^2$$

## Hint

Expand the square and sum each power separately.

## Solution

$$(2i-3)^2 = 4i^2-12i+9,$$

so

$$\sum_{i=1}^{n}(2i-3)^2 = 4\cdot\frac{n(n+1)(2n+1)}{6} - 12\cdot\frac{n(n+1)}{2} + 9n.$$

Factor out $n$:

$$n\left[\frac{2(n+1)(2n+1)}{3} - 6(n+1) + 9\right] = n\left[\frac{4n^2+6n+2-18n-18+27}{3}\right] = \boxed{\frac{n\left(4n^2-12n+11\right)}{3}}.$$
