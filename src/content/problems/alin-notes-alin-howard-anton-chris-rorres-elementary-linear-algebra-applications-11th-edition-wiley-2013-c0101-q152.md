---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q152"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 26
question_label: "26"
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

$$\begin{vmatrix} a_1+b_1t & a_2+b_2t & a_3+b_3t \\ a_1t+b_1 & a_2t+b_2 & a_3t+b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} = (1-t^2)\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$$

## Hint

Subtract $t$ times row 1 from row 2, then take out the common factor $1-t^2$.

## Solution

Apply $R_2 \leftarrow R_2 - tR_1$. Row 2 becomes
$$\begin{bmatrix} (a_1t+b_1) - t(a_1+b_1t) \\ (a_2t+b_2) - t(a_2+b_2t) \\ (a_3t+b_3) - t(a_3+b_3t) \end{bmatrix} = (1-t^2)\begin{bmatrix} b_1 \\ b_2 \\ b_3 \end{bmatrix}.$$
This row operation does not change the determinant, so
$$\begin{vmatrix} a_1+b_1t & a_2+b_2t & a_3+b_3t \\ a_1t+b_1 & a_2t+b_2 & a_3t+b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} = (1-t^2)\begin{vmatrix} a_1+b_1t & a_2+b_2t & a_3+b_3t \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}.$$
Next apply $R_1 \leftarrow R_1 - tR_2$ (again no change):
$$= (1-t^2)\begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}.$$
