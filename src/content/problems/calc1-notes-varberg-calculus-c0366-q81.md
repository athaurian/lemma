---
id: "calc1-notes-varberg-calculus-c0366-q81"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 2
question_label: "6.8 Concepts Test 2"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q81.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The area of a circle of radius $a$ is $4\int_0^a \sqrt{a^2-x^2}\,dx$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The integral $\int_0^a\sqrt{a^2-x^2}\,dx$ is the area of a quarter of the circle.

## Solution

**True.** The graph of $y = \sqrt{a^2-x^2}$ is the upper half of the circle $x^2+y^2 = a^2$. Over $[0,a]$ the integral gives the area of the quarter of the disk lying in the first quadrant, so four times it is the whole area $\pi a^2$.
