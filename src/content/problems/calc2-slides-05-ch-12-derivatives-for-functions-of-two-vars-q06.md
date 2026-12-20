---
id: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 05-Ch 12 Derivatives for Functions of Two Vars"
paper_slug: "calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars"
question_number: 6
question_label: "Example 6 (Section 12.2)"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-05-ch-12-derivatives-for-functions-of-two-vars-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/6. Fungsi Peubah Banyak/05-Ch 12 Derivatives for Functions of Two Vars.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

If $f(x,y,z) = xy + 2yz + 3zx$, find
$f_x$, $f_y$, and $f_z$.

## Hint

Differentiate with respect to one variable at a time, treating the other two as constants.

## Solution

To get $f_x$, think of $y$ and $z$ as constants and differentiate with respect to $x$:

$$f_x(x,y,z) = y + 3z.$$

To get $f_y$, treat $x$ and $z$ as constants:

$$f_y(x,y,z) = x + 2z.$$

Similarly,

$$f_z(x,y,z) = 2y + 3x.$$

$$\boxed{f_x = y + 3z, \qquad f_y = x + 2z, \qquad f_z = 2y + 3x}$$
