---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q19"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 19
question_label: "Example 3 (Section 12.7)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 62)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Let $z = f(x,y) = 2x^3 + xy - y^3$. Compute $\Delta z$ and $dz$ as $(x,y)$ changes from $(2,1)$ to $(2.03,0.98)$.

## Hint

$\Delta z$ is the exact change of $z$, while $dz = f_x\,\Delta x + f_y\,\Delta y$ is the differential approximation.

## Solution

The exact change is

$$\Delta z = f(2.03,0.98) - f(2,1) = 2(2.03)^3 + (2.03)(0.98) - (0.98)^3 - \left[2(2)^3 + 2(1) - 1^3\right] = 0.779062.$$

For the differential, $f_x = 6x^2 + y$ and $f_y = x - 3y^2$, so

$$dz = (6x^2 + y)\,\Delta x + (x - 3y^2)\,\Delta y.$$

At $(2,1)$ with $\Delta x = 0.03$ and $\Delta y = -0.02$,

$$dz = (25)(0.03) + (-1)(-0.02) = 0.75 + 0.02 = 0.77.$$

$$\boxed{\Delta z = 0.779062, \qquad dz = 0.77}$$
