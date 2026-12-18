---
id: "calc1-notes-varberg-calculus-c0399-q184"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.8"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-8"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q184.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)"
rubric_files: []
has_diagram: false
---

## Problem

Apply Euler's Method to the equation $y^{\prime} = y$, $y(0) = 1$ with an arbitrary step size $h = 1/N$ where $N$ is a positive integer. (a) Derive the relationship $y_n = (1+h)^n$. (b) Explain why $y_N$ is an approximation to $e$.

## Hint

Each Euler step multiplies by $1+h$.

## Solution

(a) $y_{n+1} = y_n + h y_n = (1+h)y_n$, and $y_0 = 1$, so by induction $y_n = \boxed{(1+h)^n}$. (b) At $x=1$ (that is, $n=N$), $y_N = \left(1+\frac{1}{N}\right)^N$, which tends to $e$ as $N\to\infty$, and $e$ is the exact value $y(1) = e^{1}$.
