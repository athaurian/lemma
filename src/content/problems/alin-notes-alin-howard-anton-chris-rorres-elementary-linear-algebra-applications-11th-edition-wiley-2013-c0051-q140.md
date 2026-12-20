---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q140"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q140.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems together by reducing the appropriate augmented matrix.
$$\begin{aligned}x_1-5x_2&=b_1\\3x_1+2x_2&=b_2\end{aligned}$$
(i) $b_1=1,\ b_2=4$
(ii) $b_1=-2,\ b_2=5$

## Hint

Form the augmented matrix with both right-hand sides, $\left[A\mid\mathbf{b}_{(i)}\mid\mathbf{b}_{(ii)}\right]$, and reduce it.

## Solution

Reducing $\left[\begin{array}{cc|cc}1&-5&1&-2\\3&2&4&5\end{array}\right]$ gives
- (i) $x_1=\frac{22}{17},\ x_2=\frac{1}{17}$
- (ii) $x_1=\frac{21}{17},\ x_2=\frac{11}{17}$
