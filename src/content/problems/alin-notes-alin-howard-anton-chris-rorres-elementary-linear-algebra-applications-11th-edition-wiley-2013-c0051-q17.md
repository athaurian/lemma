---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the matrix equation for $a$, $b$, $c$, and $d$.
$$\begin{bmatrix}a-b&b+a\\3d+c&2d-c\end{bmatrix}=\begin{bmatrix}8&1\\7&6\end{bmatrix}$$

## Hint

Equate corresponding entries to get four equations in the four unknowns.

## Solution

Equating entries gives
$$a-b=8,\quad b+a=1,\quad 3d+c=7,\quad 2d-c=6.$$
Adding the first two gives $2a=9$, so $a=\frac{9}{2}$ and $b=1-a=-\frac{7}{2}$. Adding the last two gives $5d=13$, so $d=\frac{13}{5}$ and $c=7-3d=-\frac{4}{5}$. Thus
$$a=\frac{9}{2},\quad b=-\frac{7}{2},\quad c=-\frac{4}{5},\quad d=\frac{13}{5}.$$
