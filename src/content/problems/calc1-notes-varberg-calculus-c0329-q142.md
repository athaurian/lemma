---
id: "calc1-notes-varberg-calculus-c0329-q142"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 14
question_label: "6.5 Exercise 14"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q142.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 13
    id: calc1-notes-varberg-calculus-c0329-q141

---

## Problem

Do Problem 13 assuming that the tank has circular cross sections of radius $4 + x$ feet at height $x$ feet above the base.

## Hint

The disk at height $x$ has radius $4+x$ and is lifted $10-x$ feet.

## Solution

At height $x$ the radius is $4 + x$, so the disk volume is $\pi(4+x)^2dx$ and the lift is $10 - x$:
$$
W = \int_0^{10} 50\pi(4+x)^2(10-x)\,dx.
$$
Expanding, $(16 + 8x + x^2)(10 - x) = 160 + 64x + 2x^2 - x^3$, so
$$
W = 50\pi\left[160x + 32x^2 + \frac{2x^3}{3} - \frac{x^4}{4}\right]_0^{10}
= 50\pi\left(1600 + 3200 + \frac{2000}{3} - 2500\right)
= 50\pi\cdot\frac{8900}{3} = \boxed{\frac{445{,}000\pi}{3}} \approx 466{,}039 \text{ ft-lb}.
$$
