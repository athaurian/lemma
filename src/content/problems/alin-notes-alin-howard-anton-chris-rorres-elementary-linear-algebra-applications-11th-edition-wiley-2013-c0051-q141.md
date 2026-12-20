---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es16"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q141.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 80 / book p. 66)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 9-12, solve the linear systems together by reducing the appropriate augmented matrix.
$$\begin{aligned}-x_1+4x_2+x_3&=b_1\\x_1+9x_2-2x_3&=b_2\\6x_1+4x_2-8x_3&=b_3\end{aligned}$$
(i) $b_1=0,\ b_2=1,\ b_3=0$
(ii) $b_1=-3,\ b_2=4,\ b_3=-5$

## Hint

Form the augmented matrix with both right-hand sides and reduce it.

## Solution

Reducing $\left[\begin{array}{ccc|cc}-1&4&1&0&-3\\1&9&-2&1&4\\6&4&-8&0&-5\end{array}\right]$ gives
- (i) $x_1=-18,\ x_2=-1,\ x_3=-14$
- (ii) $x_1=-\frac{421}{2},\ x_2=-\frac{25}{2},\ x_3=-\frac{327}{2}$
