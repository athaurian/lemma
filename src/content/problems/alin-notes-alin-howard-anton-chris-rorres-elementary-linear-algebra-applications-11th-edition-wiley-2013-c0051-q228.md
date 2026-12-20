---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q228"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.8, Exercise Set 1.8"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es18"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q228.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 97 / book p. 83)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, use Theorem 1.8.2 to show that $T$ is a matrix transformation.

(a) $T(x,y)=(2x+y,\ x-y)$

(b) $T(x_1,x_2,x_3)=(x_1,\ x_3,\ x_1+x_2)$

## Hint

Theorem 1.8.2: $T$ is a matrix transformation if and only if it is additive and homogeneous. Both hold because each output component is a linear expression without constant term.

## Solution

(a) Each component is a linear combination of $x$ and $y$ with no constant term, so $T$ is additive and homogeneous. Its standard matrix is $\begin{bmatrix}2&1\\1&-1\end{bmatrix}$.

(b) Similarly $T$ is additive and homogeneous, with standard matrix $\begin{bmatrix}1&0&0\\0&0&1\\1&1&0\end{bmatrix}$.
