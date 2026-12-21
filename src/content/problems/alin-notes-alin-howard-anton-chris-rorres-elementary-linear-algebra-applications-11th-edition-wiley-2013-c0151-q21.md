---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.1 (Vectors in 2-Space, 3-Space, and n-Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es31"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 155 / book p. 141)"
rubric_files: []
has_diagram: false
---

## Problem

21. Show that there do not exist scalars $c_1$, $c_2$, and $c_3$ such that $c_1(-2, 9, 6) + c_2(-3, 2, 1) + c_3(1, 7, 5) = (0, 5, 4)$.

## Hint

Equate components and look for a contradiction in the resulting linear system.

## Solution

Equating components:

$$\begin{aligned} -2c_1 - 3c_2 + c_3 &= 0 \\ 9c_1 + 2c_2 + 7c_3 &= 5 \\ 6c_1 + c_2 + 5c_3 &= 4 \end{aligned}$$

The first equation gives $c_3 = 2c_1 + 3c_2$. Substituting into the second gives $23c_1 + 23c_2 = 5$, so $c_1 + c_2 = \tfrac{5}{23}$; substituting into the third gives $16c_1 + 16c_2 = 4$, so $c_1 + c_2 = \tfrac{1}{4}$. These are incompatible, so the system has no solution.
