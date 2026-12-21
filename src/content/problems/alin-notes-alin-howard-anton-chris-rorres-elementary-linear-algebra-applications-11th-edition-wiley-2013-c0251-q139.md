---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 139
question_label: "4.10 Exercise 33"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 293 / book p. 279)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that the matrix transformations $T_A$ and $T_B$ commute if and only if the matrices $A$ and $B$ commute.

## Hint

Two matrix transformations are equal exactly when their standard matrices are equal, because the $j$-th column of the matrix is $T(\mathbf{e}_j)$.

## Solution

By the composition formula, $T_A \circ T_B = T_{AB}$ and $T_B \circ T_A = T_{BA}$.

($\Rightarrow$) If $T_A$ and $T_B$ commute, then $T_{AB} = T_{BA}$, so $AB\mathbf{x} = BA\mathbf{x}$ for every $\mathbf{x}$. Taking $\mathbf{x} = \mathbf{e}_j$ shows the $j$-th columns of $AB$ and $BA$ agree for every $j$, hence $AB = BA$.

($\Leftarrow$) If $AB = BA$, then $T_A \circ T_B = T_{AB} = T_{BA} = T_B \circ T_A$. $\blacksquare$
