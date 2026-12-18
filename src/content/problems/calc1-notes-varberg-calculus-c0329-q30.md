---
id: "calc1-notes-varberg-calculus-c0329-q30"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 40
question_label: "6.1 Exercise 40"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q30.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Parabolic Rule with $n = 8$ to approximate the area of the region trapped between $y = \ln(x + 1)$ and $y = x/4$. Hint: One point of intersection is obvious; the other you must approximate.

## Hint

The curves meet at $x = 0$ and at $x \approx 9.3467$ (solve $\ln(x+1) = x/4$ numerically); apply Simpson's rule on $[0, r]$.

## Solution

The intersections are $x = 0$ (obvious) and the positive root $r$ of $\ln(x+1) = x/4$. Numerically, $r \approx 9.34665$ (Newton's method converges quickly, e.g. $r_{n+1} = r_n - \frac{\ln(r_n+1) - r_n/4}{1/(r_n+1) - 1/4}$).

On $[0,r]$, $\ln(x+1) \ge x/4$, so with $h(x) = \ln(x+1) - x/4$ and $n = 8$, $\Delta x = r/8 \approx 1.16833$. The node values of $h$ are
$$
0,\ 0.4819,\ 0.6208,\ 0.6289,\ 0.5674,\ 0.4626,\ 0.3282,\ 0.1723,\ 0.
$$
The Parabolic Rule gives
$$
A \approx \frac{\Delta x}{3}\Big[0 + 4(0.4819 + 0.6289 + 0.4626 + 0.1723) + 2(0.6208 + 0.5674 + 0.3282) + 0\Big]
\approx \boxed{3.9005}.
$$
For reference, the exact area is $\approx 3.9100$.
