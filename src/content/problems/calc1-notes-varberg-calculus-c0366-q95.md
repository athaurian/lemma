---
id: "calc1-notes-varberg-calculus-c0366-q95"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 16
question_label: "6.8 Concepts Test 16"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q95.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The area of the region bounded by $y = \sqrt{x}$, $y = 0$, and $x = 9$ is $\int_0^3 (9-y^2)\,dy$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

Integrate horizontally: the region is $y^2 \le x \le 9$ for $0 \le y \le 3$.

## Solution

**True.** The region is $\{(x,y): 0 \le y \le 3,\ y^2 \le x \le 9\}$. Integrating with respect to $y$:
$$\int_0^3 (9-y^2)\,dy = 27 - 9 = 18,$$
which equals $\int_0^9 \sqrt{x}\,dx = 18$.
