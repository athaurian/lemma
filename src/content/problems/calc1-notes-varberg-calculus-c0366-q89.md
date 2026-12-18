---
id: "calc1-notes-varberg-calculus-c0366-q89"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 10
question_label: "6.8 Concepts Test 10"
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
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q89.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The work required to stretch a spring 2 inches beyond its natural length is twice that required to stretch it 1 inch (assume Hooke's Law).

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Hooke's Law gives $W = \int_0^d kx\,dx = \frac{1}{2}kd^2$, which grows with the square of the extension.

## Solution

**False.** With $F = kx$, the work to stretch a distance $d$ is
$$W = \int_0^d kx\,dx = \frac{1}{2}kd^2.$$
For $d = 2$ inches, $W = 2k$; for $d = 1$ inch, $W = k/2$. Stretching 2 inches takes **four times** the work of 1 inch, not twice.
