---
id: "calc1-notes-varberg-calculus-c0329-q64"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 37
question_label: "6.2 Exercise 37"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q64.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 341)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: example
    label: Example 4
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 337
    excerpt: ■ EXAMPLE 4 The semicircular region bounded by the curve x = 24 - y2 and the y-axis is revolved about the line x = - 1. Set up the integral that represents its volume. SOLUTION Here the outer radius of the washer is 1 + 24 - y 2 and the inner radius is 1. Figure 11 exhibits the solution. The integral can be simplified. The part above the x-axis has the same volume as the part below it (which manifests itself in an even integrand). Thus, we may integrate from 0 to 2 and double the result. 2

---

## Problem

Complete the evaluation of the integral in Example 4 by noting that
$$\int_0^2 \left[2\sqrt{4 - y^2} + 4 - y^2\right]dy = 2\int_0^2 \sqrt{4 - y^2}\,dy + \int_0^2 (4 - y^2)\,dy.$$
Now interpret the first integral as the area of a quarter circle.

## Hint

$\int_0^2\sqrt{4-y^2}dy$ is a quarter of the area of the circle of radius $2$, i.e. $\pi$.

## Solution

The first integral is the area of the quarter circle of radius $2$:
$$\int_0^2 \sqrt{4 - y^2}\,dy = \frac{\pi(2)^2}{4} = \pi.$$
The second is elementary:
$$\int_0^2 (4 - y^2)\,dy = \left[4y - \frac{y^3}{3}\right]_0^2 = 8 - \frac83 = \frac{16}{3}.$$
Therefore
$$\int_0^2 \left[2\sqrt{4 - y^2} + 4 - y^2\right]dy = 2\pi + \frac{16}{3} = \frac{6\pi + 16}{3} \approx 11.62,$$
Since the integrand is even, the volume of Example 4 is $V = 2\pi$ times this integral:
$$V = 2\pi\left(2\pi + \frac{16}{3}\right) = \boxed{4\pi^2 + \frac{32\pi}{3}} \approx 73.0.$$
