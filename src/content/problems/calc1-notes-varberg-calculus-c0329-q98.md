---
id: "calc1-notes-varberg-calculus-c0329-q98"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 5
question_label: "6.4 Exercise 5"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q98.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$x = \frac{y^4}{16} + \frac{1}{2y^2}$ between $y = -3$ and $y = -2$. Hint: Watch signs; $\sqrt{u^2} = -u$ when $u < 0$.

## Hint

$\frac{dx}{dy} = \frac{y^3}{4} - \frac{1}{y^3}$ and $1 + \left(\frac{dx}{dy}\right)^2 = \left(\frac{y^3}{4} + \frac{1}{y^3}\right)^2$; on $[-3,-2]$ the bracket is negative.

## Solution

$\frac{dx}{dy} = \frac{y^3}{4} - \frac{1}{y^3}$, so
$$
1 + \left(\frac{dx}{dy}\right)^2 = \frac{y^6}{16} + \frac12 + \frac{1}{y^6}
= \left(\frac{y^3}{4} + \frac{1}{y^3}\right)^2.
$$
For $y \in [-3,-2]$ both terms in the bracket are negative, so the square root equals $-\left(\frac{y^3}{4} + \frac{1}{y^3}\right)$. Hence
$$
L = \int_{-3}^{-2} -\left(\frac{y^3}{4} + \frac{1}{y^3}\right)dy
= \left[-\frac{y^4}{16} + \frac{1}{2y^2}\right]_{-3}^{-2}
= \left(-1 + \frac18\right) - \left(-\frac{81}{16} + \frac{1}{18}\right)
= \boxed{\frac{595}{144}} \approx 4.13.
$$
