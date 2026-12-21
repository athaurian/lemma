---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q125"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 125
question_label: "11"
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

Find the coordinate vector of $\mathbf{w}$ relative to the basis $S = \{\mathbf{u}_1, \mathbf{u}_2\}$ for $\mathbb{R}^2$.

(a) $\mathbf{u}_1 = (2, -4)$, $\mathbf{u}_2 = (3, 8)$; $\mathbf{w} = (1, 1)$

(b) $\mathbf{u}_1 = (1, 1)$, $\mathbf{u}_2 = (0, 2)$; $\mathbf{w} = (a, b)$

## Hint

Solve $c_1\mathbf{u}_1 + c_2\mathbf{u}_2 = \mathbf{w}$ for $c_1, c_2$.

## Solution

(a) Solve $c_1(2, -4) + c_2(3, 8) = (1, 1)$:
$$\begin{aligned} 2c_1 + 3c_2 &= 1 \\ -4c_1 + 8c_2 &= 1 \end{aligned}$$
From the first equation $c_1 = (1 - 3c_2)/2$. Substituting into the second gives $-2(1 - 3c_2) + 8c_2 = 1$, so $14c_2 = 3$ and $c_2 = 3/14$, $c_1 = 5/28$. Hence $(\mathbf{w})_S = (5/28, 3/14)$.

(b) Solve $c_1(1, 1) + c_2(0, 2) = (a, b)$: $c_1 = a$ and $c_1 + 2c_2 = b$, so $c_2 = (b - a)/2$. Hence $(\mathbf{w})_S = (a, (b - a)/2)$.

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 11. (a) $(5/28, 3/14)$ (b) $(a, (b - a)/2)$
