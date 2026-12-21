---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q19.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find scalars $c_1$, $c_2$, and $c_3$ for which the equation is satisfied.

19. $c_1(1, -1, 0) + c_2(3, 2, 1) + c_3(0, 1, 4) = (-1, 1, 19)$

## Hint

Equate components to get three linear equations in $c_1$, $c_2$, $c_3$ and solve the system.

## Solution

Equating components:

$$\begin{aligned} c_1 + 3c_2 &= -1 \\ -c_1 + 2c_2 + c_3 &= 1 \\ c_2 + 4c_3 &= 19 \end{aligned}$$

From the first equation $c_1 = -1 - 3c_2$. Substituting into the second gives $5c_2 + c_3 = 0$, so $c_3 = -5c_2$. The third equation then gives $c_2 - 20c_2 = 19$, so $c_2 = -1$, $c_3 = 5$, and $c_1 = 2$. Check: $-2 - 2 + 5 = 1$.
