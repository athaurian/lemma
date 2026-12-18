---
id: "calc1-notes-varberg-calculus-c0329-q27"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 37
question_label: "6.1 Exercise 37"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q27.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region in the first quadrant below $y = e^{-x}$ above $y = \frac12$.

## Hint

The curves meet where $e^{-x} = \frac12$, i.e. $x = \ln 2$.

## Solution

The region runs from $x = 0$ to $x = \ln 2$ (where $e^{-x} = \frac12$).
$$
A = \int_0^{\ln 2}\left(e^{-x} - \frac12\right)dx
= \left[-e^{-x} - \frac{x}{2}\right]_0^{\ln 2}
= \left(-\frac12 - \frac{\ln 2}{2}\right) - (-1) = \boxed{\frac12 - \frac{\ln 2}{2}} \approx 0.1534.
$$
The region is about $0.69$ wide and at most $0.5$ tall, so this is reasonable.
