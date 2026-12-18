---
id: "calc1-notes-varberg-calculus-c0329-q84"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.3 - Volumes of Solids of Revolution: Shells"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 16
question_label: "6.3 Exercise 16"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q84.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 346)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 15
    id: calc1-notes-varberg-calculus-c0329-q83

---

## Problem

Follow the directions of Problem 15 for the region $R$ bounded by $y = x^3 + 1$ and $y = 0$ and between $x = 0$ and $x = 2$.

## Hint

The region is $0 \le y \le x^3 + 1$ on $[0,2]$; adapt the four integrals of Problem 15.

## Solution

(a) Area:
$$A = \boxed{\int_0^2 (x^3 + 1)\,dx}.$$

(b) About the $y$-axis (shells):
$$V = \boxed{2\pi\int_0^2 x(x^3 + 1)\,dx}.$$

(c) About $y = -1$ (washers, outer radius $x^3 + 2$, inner radius $1$):
$$V = \boxed{\pi\int_0^2\left[(x^3 + 2)^2 - 1\right]dx}.$$

(d) About $x = 4$ (shells, radius $4 - x$):
$$V = \boxed{2\pi\int_0^2 (4 - x)(x^3 + 1)\,dx}.$$
