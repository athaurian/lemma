---
id: "calc1-notes-varberg-calculus-c0268-q277"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q277.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)"
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$$S(y) = y^2,\quad [0,b]$$

## Hint

The average value is $\frac{b^2}{3}$.

## Solution

$$\frac1b\int_0^b y^2dy = \frac{b^2}{3}.$$

Solving $c^2 = \frac{b^2}{3}$ on $(0,b)$ gives $c = \boxed{\frac{b}{\sqrt3}}$.
