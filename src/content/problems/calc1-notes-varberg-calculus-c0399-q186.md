---
id: "calc1-notes-varberg-calculus-c0399-q186"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.8"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-8"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q186.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)"
rubric_files: []
has_diagram: false
references:
  - kind: problem
    label: Problem 18
    id: calc1-notes-varberg-calculus-c0399-q185

---

## Problem

Consider the differential equation $y^{\prime} = f(x)$, $y(x_0) = 0$ of Problem 18. For this problem, let $f(x) = \sin x^2$, $x_0 = 0$, and $h = 0.1$. (a) Integrate both sides of the equation from $x_0$ to $x_1 = x_0+h$. To approximate the integral, use a Riemann sum with a single interval, evaluating the integrand at the left end point. (b) Integrate both sides of $y^{\prime} = f(x)$ from $x_0$ to $x_2 = x_0+2h$. Again, to approximate the integral use a left end point Riemann sum, but with two intervals. (c) Continue the process described in parts (a) and (b) until $x_n = 1$. Use a left end point Riemann sum with ten intervals to approximate the integral. (d) Describe how this method is related to Euler's Method.

## Hint

Each step adds $h\,f(x_k)$ with the left endpoint.

## Solution

(a) $y(0.1)\approx 0.1\sin 0 = \boxed{0}$. (b) $y(0.2)\approx 0.1[\sin 0+\sin(0.1)^2] \approx \boxed{0.0001}$. (c) $y(1)\approx 0.1\sum_{k=0}^{9}\sin(0.1k)^2 \approx \boxed{0.2691}$. (d) This is exactly Euler\'s Method: each step $y_{n+1} = y_n + h f(x_n)$ is the left endpoint rectangle rule for the next increment.
