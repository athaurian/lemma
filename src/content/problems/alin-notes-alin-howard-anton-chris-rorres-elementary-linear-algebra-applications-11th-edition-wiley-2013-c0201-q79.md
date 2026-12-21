---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 79
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 211)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

In each part, determine whether the three vectors lie in a plane in $\mathbb{R}^3$.

(a) $\mathbf{v}_1 = (2, -2, 0)$, $\mathbf{v}_2 = (6, 1, 4)$, $\mathbf{v}_3 = (2, 0, -4)$

(b) $\mathbf{v}_1 = (-6, 7, 2)$, $\mathbf{v}_2 = (3, 2, 4)$, $\mathbf{v}_3 = (4, -1, 2)$

## Hint

Three vectors lie in a plane exactly when they are linearly dependent, that is, when the determinant with them as rows is zero.

## Solution

(a) The determinant is
$$\begin{vmatrix} 2 & -2 & 0 \\ 6 & 1 & 4 \\ 2 & 0 & -4 \end{vmatrix} = -72 \neq 0,$$
so the vectors are linearly independent and do not lie in a plane.

(b) The determinant is
$$\begin{vmatrix} -6 & 7 & 2 \\ 3 & 2 & 4 \\ 4 & -1 & 2 \end{vmatrix} = 0,$$
so the vectors are linearly dependent and lie in a plane.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 7. (a) The vectors do not lie in a plane (b) The vectors lie in a plane
