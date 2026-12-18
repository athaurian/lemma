---
id: "calc1-notes-varberg-calculus-c0366-q97"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 18
question_label: "6.8 Concepts Test 18"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q97.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The centroid of a triangle with base on the $x$-axis has $y$-coordinate equal to one-third the altitude of the triangle.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

From Problem Set 6.6, Exercise 30: $\bar{y} = h/3$ for a triangle of height $h$.

## Solution

**True.** For a triangle of base $b$ and altitude $h$ with the base on the $x$-axis, the width at height $y$ is $b(1-y/h)$, so
$$\bar{y} = \frac{\int_0^h y\,b(1-y/h)\,dy}{\int_0^h b(1-y/h)\,dy} = \frac{bh^2/6}{bh/2} = \boxed{\frac{h}{3}}.$$
