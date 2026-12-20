---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 131)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25–28, confirm the identities without evaluating the determinants directly.

$$\begin{vmatrix} a_1 & b_1+ta_1 & c_1+rb_1+sa_1 \\ a_2 & b_2+ta_2 & c_2+rb_2+sa_2 \\ a_3 & b_3+ta_3 & c_3+rb_3+sa_3 \end{vmatrix} = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$$

## Hint

Subtract $t$ times column 1 from column 2, then subtract $r$ times the new column 2 and $s$ times column 1 from column 3.

## Solution

Apply $C_2 \leftarrow C_2 - tC_1$. The second column becomes $(b_1,b_2,b_3)^T$. Then apply $C_3 \leftarrow C_3 - rC_2 - sC_1$, where $C_2$ is the new second column. The third column becomes
$$(c_i + rb_i + sa_i) - r b_i - s a_i = c_i \quad (i = 1,2,3).$$
Column additions do not change the determinant, so the original determinant equals
$$\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}.$$
This is the transpose of the matrix on the right, and a matrix and its transpose have the same determinant, so it equals
$$\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}.$$
