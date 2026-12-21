---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q127"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 127
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 219)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

Find the coordinate vector of $\mathbf{v}$ relative to the basis $S = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ for $\mathbb{R}^3$.

(a) $\mathbf{v} = (2, -1, 3)$; $\mathbf{v}_1 = (1, 0, 0)$, $\mathbf{v}_2 = (2, 2, 0)$, $\mathbf{v}_3 = (3, 3, 3)$

(b) $\mathbf{v} = (5, -12, 3)$; $\mathbf{v}_1 = (1, 2, 3)$, $\mathbf{v}_2 = (-4, 5, 6)$, $\mathbf{v}_3 = (7, -8, 9)$

## Hint

Solve the triangular system in (a) from the bottom up, and a full $3 \times 3$ system in (b).

## Solution

(a) Solve $c_1(1, 0, 0) + c_2(2, 2, 0) + c_3(3, 3, 3) = (2, -1, 3)$:
$3c_3 = 3$ gives $c_3 = 1$; $2c_2 + 3 = -1$ gives $c_2 = -2$; $c_1 - 4 + 3 = 2$ gives $c_1 = 3$. So $(\mathbf{v})_S = (3, -2, 1)$.

(b) Solving $c_1(1, 2, 3) + c_2(-4, 5, 6) + c_3(7, -8, 9) = (5, -12, 3)$ gives $c_1 = -2$, $c_2 = 0$, $c_3 = 1$. So $(\mathbf{v})_S = (-2, 0, 1)$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 13. (a) $(3, -2, 1)$ (b) $(-2, 0, 1)$
