---
id: "calc1-notes-varberg-calculus-c0329-q157"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 37
question_label: "6.5 Exercise 37"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q157.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 361)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 35
    id: calc1-notes-varberg-calculus-c0329-q156
  - kind: figure
    label: Figure 20
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 361

---

## Problem

Rather than lifting the buoy of Problem 35 and Figure 20 out of the water, suppose that we attempt to push it down until its top is even with the water level. Assume that $h = 8$, that the top is originally $2$ feet above water level, and that the buoy weighs $300$ pounds. How much work is required? Hint: You do not need to know $a$ (the radius at water level), but it is helpful to know that $\delta\left(\frac13\pi a^2\right)(8) = 300$ Archimedes' Principle implies that the force needed to hold the buoy $z$ feet ($0 \le z \le 2$) below floating position is equal to the weight of the additional water displaced.

## Hint

Extra displaced weight at push-down $z$ is $300\left[\left(\frac{8+z}{8}\right)^3 - 1\right]$.

## Solution

The buoy floats with submerged cone height $8$ and waterline radius $a$, so the displaced water weighs $300$ lb:
$$
\delta\cdot\frac13\pi a^2\cdot 8 = 300.
$$
When pushed down $z$ feet, the submerged height is $8 + z$, and the submerged cone is similar to the original with scale $\frac{8+z}{8}$. Its displaced weight is $300\left(\frac{8+z}{8}\right)^3$, so the extra displaced weight, i.e. the force needed to hold it, is
$$
F(z) = 300\left[\left(\frac{8+z}{8}\right)^3 - 1\right], \quad 0 \le z \le 2.
$$
Thus
$$
W = \int_0^2 300\left[\left(\frac{8+z}{8}\right)^3 - 1\right]dz
= 300\left[\frac{(8+z)^4}{4\cdot 8^3} - z\right]_0^2
= 300\left[\frac{10^4 - 8^4}{2048} - 2\right]
= 300\cdot\frac{113}{128} = \boxed{\frac{8475}{32}} \approx 264.8 \text{ ft-lb}.
$$
