---
id: "calc1-notes-varberg-calculus-c0366-q96"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 17
question_label: "6.8 Concepts Test 17"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q96.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If the density of a wire is proportional to the square of the distance from its midpoint, then its center of mass is at the midpoint.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The density is symmetric about the midpoint.

## Solution

**True.** Put the midpoint at $x = 0$. The density is $\delta(x) = c x^2$, an even function of $x$. Then
$$\bar{x} = \frac{\int_{-L}^{L} x\,cx^2\,dx}{\int_{-L}^{L} cx^2\,dx} = 0$$
because the numerator is the integral of an odd function over a symmetric interval. The center of mass is the midpoint.
