---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 13
question_label: "T3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

T3. The owner of a rapidly expanding business finds that for the first five months of the year the sales (in thousands) are \$4.0, \$4.4, \$5.2, \$6.4, and \$8.0. The owner plots these figures on a graph and conjectures that for the rest of the year, the sales curve can be approximated by a quadratic polynomial. Find the least squares quadratic polynomial fit to the sales curve, and use it to project the sales for the twelfth month of the year.

## Hint

Fit $y = a_0 + a_1x + a_2x^2$ to the points $(1,4.0), (2,4.4), (3,5.2), (4,6.4), (5,8.0)$, then evaluate at $x = 12$.

## Solution

Take $x$ as the month number and $y$ as sales in thousands. The design matrix has rows $(1, x, x^2)$ for $x = 1, \dots, 5$, and the normal system gives
$$y = 4 - 0.2x + 0.2x^2.$$
This quadratic passes through all five data points exactly, as the check in the verification script confirms. For the twelfth month,
$$y(12) = 4 - 2.4 + 28.8 = 30.4,$$
so projected sales are \$30.4 thousand.
