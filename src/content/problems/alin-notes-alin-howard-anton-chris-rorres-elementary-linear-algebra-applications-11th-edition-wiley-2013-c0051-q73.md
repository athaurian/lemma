---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q73"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $R$ is a $1\times n$ matrix and $C$ is an $n\times 1$ matrix, then $RC=\operatorname{tr}(CR)$.

## Hint

$RC$ is a $1\times1$ matrix and $CR$ is $n\times n$. Compute the diagonal of $CR$.

## Solution

Write $R=\begin{bmatrix}r_1&\cdots&r_n\end{bmatrix}$ and $C=\begin{bmatrix}c_1\\ \vdots\\ c_n\end{bmatrix}$. Then
$$RC=r_1c_1+\cdots+r_nc_n.$$
The matrix $CR$ has $(i,i)$ entry $c_ir_i$, so
$$\operatorname{tr}(CR)=\sum_{i=1}^n c_ir_i=\sum_{i=1}^n r_ic_i=RC.$$
