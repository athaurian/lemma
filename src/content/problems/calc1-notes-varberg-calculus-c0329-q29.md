---
id: "calc1-notes-varberg-calculus-c0329-q29"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 39
question_label: "6.1 Exercise 39"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q29.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Parabolic Rule with $n = 8$ to approximate the area of the region trapped between $y = 1 - e^{-x^2}$ and $y = e^{-x^2}$.

## Hint

They meet where $e^{-x^2} = \frac12$, at $x = \pm a$ with $a = \sqrt{\ln 2}$; apply Simpson's rule to $|1 - 2e^{-x^2}|$ on $[-a,a]$.

## Solution

The curves meet where $1 - e^{-x^2} = e^{-x^2}$, i.e. $e^{-x^2} = \frac12$, so $x = \pm a$ with $a = \sqrt{\ln 2} \approx 0.8326$. The height between them is $h(x) = |1 - 2e^{-x^2}|$.

With $n = 8$, step $\Delta x = \frac{2a}{8} = \frac{a}{4} \approx 0.2081$, and node values
$$
h: 0,\ 0.9152,\ 0.6818,\ 0.3538,\ 1,\ 0.3538,\ 0.6818,\ 0.9152,\ 0
$$
(from $x = -a$ to $x = a$), the Parabolic Rule gives
$$
A \approx \frac{\Delta x}{3}\Big[0 + 4(0.9152 + 0.3538 + 0.3538 + 0.9152) + 2(0.6818 + 1 + 0.6818) + 0\Big]
\approx \boxed{1.0326}.
$$
For reference, the exact area is $2\sqrt{\pi}\,\operatorname{erf}(\sqrt{\ln 2}) - 2\sqrt{\ln 2} \approx 1.0325$, so the approximation is excellent.
