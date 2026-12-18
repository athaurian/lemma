---
id: "calc1-notes-varberg-calculus-c0366-q82"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 3
question_label: "6.8 Concepts Test 3"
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
correct_choice: "false"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q82.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The area of the region bounded by $y = f(x)$, $y = g(x)$, $x = a$, and $x = b$ is either $\int_a^b [f(x)-g(x)]\,dx$ or its negative.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

If the curves cross, the area is $\int |f-g|$, which is neither the integral nor its negative.

## Solution

**False** in general. If $f - g$ does not change sign on $[a,b]$, then the area is $\left|\int_a^b (f-g)\,dx\right|$. But when the curves cross inside the interval, the area is $\int_a^b |f-g|\,dx$, which is strictly larger than both $\int (f-g)$ and its negative.

Counterexample: $f(x) = x$, $g(x) = 0$ on $[-1,1]$. Then $\int_{-1}^1 (x - 0)\,dx = 0$, but the area between the curves is $1$.
