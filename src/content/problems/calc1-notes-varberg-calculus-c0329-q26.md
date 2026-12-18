---
id: "calc1-notes-varberg-calculus-c0329-q26"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 36
question_label: "6.1 Exercise 36"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q26.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the curve $y = 1/x^2$ for $1 \le x \le 6$.

(a) Calculate the area under this curve.

(b) Determine $c$ so that the line $x = c$ bisects the area of part (a).

(c) Determine $d$ so that the line $y = d$ bisects the area of part (a).

## Hint

The area is $\int_1^6 x^{-2}dx$; in (c), the line $y = d$ cuts the region where $1/x^2 \ge d$, i.e. up to $x = 1/\sqrt d$.

## Solution

The antiderivative is $-1/x$.

(a) $A = \int_1^6 \frac{dx}{x^2} = \left[-\frac1x\right]_1^6 = 1 - \frac16 = \boxed{\frac56}$.

(b) $\int_1^c \frac{dx}{x^2} = 1 - \frac1c = \frac{5}{12}$, so $\frac1c = \frac{7}{12}$ and $c = \boxed{\frac{12}{7}} \approx 1.714$.

(c) The part of the region above $y = d$ is $\{1 \le x \le 1/\sqrt d\}$ (assuming $d \le 1$), with area $1 - \sqrt d = \frac{5}{12}$, so $\sqrt d = \frac{7}{12}$ and $d = \boxed{\frac{49}{144}} \approx 0.340$.
