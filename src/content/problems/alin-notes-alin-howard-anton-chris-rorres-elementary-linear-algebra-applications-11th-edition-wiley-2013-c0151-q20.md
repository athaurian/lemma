---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-20, find scalars $c_1$, $c_2$, and $c_3$ for which the equation is satisfied.

20. $c_1(-1, 0, 2) + c_2(2, 2, -2) + c_3(1, -2, 1) = (-6, 12, 4)$

## Hint

Equate components and solve the resulting $3 \times 3$ linear system.

## Solution

Equating components:

$$\begin{aligned} -c_1 + 2c_2 + c_3 &= -6 \\ 2c_2 - 2c_3 &= 12 \\ 2c_1 - 2c_2 + c_3 &= 4 \end{aligned}$$

The second equation gives $c_2 = c_3 + 6$ and the first gives $c_1 = 3c_3 + 18$. Substituting into the third: $2(3c_3 + 18) - 2(c_3 + 6) + c_3 = 4$, so $5c_3 + 24 = 4$, $c_3 = -4$, $c_2 = 2$, $c_1 = 6$. Check: $-6 + 4 - 4 = -6$.
