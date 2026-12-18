---
id: "calc1-notes-varberg-calculus-c0366-q62"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 24
question_label: "6.7 Exercise 24"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q62.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the value of $k$ that makes $f(x) = kx^2(5-x)^2$, $0 \le x \le 5$, a valid PDF.

## Hint

Expand $x^2(5-x)^2$ or note $\int_0^5 x^2(5-x)^2 dx = 5^5 B(3,3)$.

## Solution

Expand and integrate:
$$\int_0^5 x^2(5-x)^2\,dx = \int_0^5 (25x^2 - 10x^3 + x^4)\,dx = \frac{25\cdot 125}{3} - \frac{10\cdot 625}{4} + \frac{3125}{5} = \frac{3125}{30}.$$
Since $1 = k\cdot\frac{3125}{30}$, we get $k = \frac{30}{3125} = \boxed{\frac{6}{625}}$.
