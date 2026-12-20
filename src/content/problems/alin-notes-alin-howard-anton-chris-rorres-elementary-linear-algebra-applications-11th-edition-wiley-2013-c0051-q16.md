---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q16.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the matrix equation for $a$, $b$, $c$, and $d$.
$$\begin{bmatrix}a&3\\-1&a+b\end{bmatrix}=\begin{bmatrix}4&d-2c\\d+2c&-2\end{bmatrix}$$

## Hint

Equate corresponding entries to get four equations in the four unknowns.

## Solution

Equating entries gives
$$a=4,\quad 3=d-2c,\quad -1=d+2c,\quad a+b=-2.$$
Adding the middle two equations gives $2=2d$, so $d=1$ and then $c=-1$. From $a=4$ and $a+b=-2$ we get $b=-6$. Thus
$$a=4,\quad b=-6,\quad c=-1,\quad d=1.$$
