---
id: "calc1-notes-varberg-calculus-c0329-q86"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 18
question_label: "6.3 Exercise 18"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q86.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 17
    id: calc1-notes-varberg-calculus-c0329-q85

---

## Problem

Follow the directions of Problem 17, but revolve $R$ about the line $y = 4$. Use the Parabolic Rule with $n = 8$ to approximate the integral.

## Hint

Washers: outer radius $4 - \sqrt{-\ln x}$, inner radius $3$; apply Simpson's rule on $[e^{-1},1]$.

## Solution

With $R$ as in Problem 17 ($e^{-1} \le x \le 1$, $\sqrt{-\ln x} \le y \le 1$), revolution about $y = 4$ gives washers with outer radius $4 - \sqrt{-\ln x}$ and inner radius $3$:
$$
V = \pi\int_{e^{-1}}^{1}\left[\left(4 - \sqrt{-\ln x}\right)^2 - 9\right]dx.
$$
For the Parabolic Rule take $h = \frac{1 - e^{-1}}{8} \approx 0.07902$. The integrand $g(x) = \pi\left[\left(4 - \sqrt{-\ln x}\right)^2 - 9\right]$ has node values
$$
0,\ 1.9659,\ 3.8626,\ 5.7517,\ 7.6941,\ 9.7683,\ 12.1079,\ 15.0392,\ 21.9911
$$
(from $x = e^{-1}$ to $x = 1$). Then
$$
V \approx \frac{h}{3}\Big[0 + 21.9911 + 4(1.9659 + 5.7517 + 9.7683 + 15.0392) + 2(3.8626 + 7.6941 + 12.1079)\Big]
\approx \boxed{5.2524}.
$$
The exact value is $\approx 5.2073$; the modest difference is due to the square-root singularity of the integrand's derivative at $x = 1$.
