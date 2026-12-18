---
id: "calc1-notes-varberg-calculus-c0268-q279"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q279.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$$q(y) = ay^2,\quad [0,b]$$

## Hint

The average value is $\frac{ab^2}{3}$.

## Solution

$$\frac1b\int_0^b ay^2dy = \frac{ab^2}{3}.$$

Solving $ac^2 = \frac{ab^2}{3}$ on $(0,b)$ gives $c = \boxed{\frac{b}{\sqrt3}}$.
