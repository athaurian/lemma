---
id: "calc1-notes-varberg-calculus-c0329-q28"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 38
question_label: "6.1 Exercise 38"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q28.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the region trapped between $y = xe^{-x^2}$ and $y = x/4$. Hint: There are two separate regions.

## Hint

The curves meet at $x = 0$ and at $x = \pm\sqrt{\ln 4}$; by symmetry the two trapped regions have equal area.

## Solution

Set $xe^{-x^2} = x/4$: either $x = 0$ or $e^{-x^2} = \frac14$, i.e. $x^2 = \ln 4$ and $x = \pm\sqrt{\ln 4} = \pm\sqrt{2\ln 2}$.

For $x > 0$ the curve $xe^{-x^2}$ lies above $x/4$ on $(0, \sqrt{\ln 4})$, and by symmetry the region on the negative side is congruent, so
$$
A = 2\int_0^{\sqrt{\ln 4}}\left(xe^{-x^2} - \frac{x}{4}\right)dx
= 2\left[-\frac{e^{-x^2}}{2} - \frac{x^2}{8}\right]_0^{\sqrt{\ln 4}}
= 2\left[\left(-\frac18 - \frac{\ln 4}{8}\right) + \frac12\right]
= \boxed{\frac34 - \frac{\ln 2}{2}} \approx 0.403.
$$
(The last step uses $\ln 4 = 2\ln 2$.)
