---
id: "calc1-notes-varberg-calculus-c0329-q51"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 24
question_label: "6.2 Exercise 24"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q51.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 23
    id: calc1-notes-varberg-calculus-c0329-q50

---

## Problem

Do Problem 23 assuming that every cross section by a plane perpendicular to the $x$-axis is an isosceles triangle with base on the $xy$-plane and altitude $4$. Hint: To complete the evaluation, interpret $\int_{-2}^{2}\sqrt{4 - x^2}\,dx$ as the area of a semicircle.

## Hint

The triangle at $x$ has base $2\sqrt{4-x^2}$ and height $4$, so its area is $4\sqrt{4-x^2}$.

## Solution

At $x$ the triangle has base $2\sqrt{4 - x^2}$ (the chord of the circle) and altitude $4$, so its area is
$$
A(x) = \frac12\cdot 2\sqrt{4 - x^2}\cdot 4 = 4\sqrt{4 - x^2}.
$$
Then
$$
V = \int_{-2}^{2} 4\sqrt{4 - x^2}\,dx = 4\cdot\left(\text{area of the semicircle of radius } 2\right)
= 4\cdot\frac{\pi(2)^2}{2} = \boxed{8\pi} \approx 25.13,
$$
since $\int_{-2}^{2}\sqrt{4 - x^2}\,dx$ is exactly the area of the upper semicircle.
