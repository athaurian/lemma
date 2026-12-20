---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 2
question_label: "Example 1 (Section 12.2)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Find $f_x(1,2)$ and $f_y(1,2)$ if $f(x,y) = x^2y + 3y^3$.

## Hint

Differentiate with respect to one variable while treating the other as a constant, then substitute the point.

## Solution

To find $f_x$, treat $y$ as a constant and differentiate with respect to $x$:

$$f_x(x,y) = 2xy + 0 = 2xy, \qquad f_x(1,2) = 2 \cdot 1 \cdot 2 = 4.$$

Similarly, treat $x$ as a constant and differentiate with respect to $y$:

$$f_y(x,y) = x^2 + 9y^2, \qquad f_y(1,2) = 1^2 + 9 \cdot 2^2 = 37.$$

$$\boxed{f_x(1,2) = 4, \qquad f_y(1,2) = 37}$$
