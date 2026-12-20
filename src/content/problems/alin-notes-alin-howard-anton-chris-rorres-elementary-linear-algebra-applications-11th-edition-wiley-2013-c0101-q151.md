---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q151"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 25
question_label: "25"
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

$$\begin{vmatrix} a_1 & b_1 & a_1+b_1+c_1 \\ a_2 & b_2 & a_2+b_2+c_2 \\ a_3 & b_3 & a_3+b_3+c_3 \end{vmatrix} = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$$

## Hint

Replace column 3 by column 3 minus column 1 minus column 2.

## Solution

Apply $C_3 \leftarrow C_3 - C_1 - C_2$. The third column becomes
$$\begin{bmatrix} (a_1+b_1+c_1) - a_1 - b_1 \\ (a_2+b_2+c_2) - a_2 - b_2 \\ (a_3+b_3+c_3) - a_3 - b_3 \end{bmatrix} = \begin{bmatrix} c_1 \\ c_2 \\ c_3 \end{bmatrix}.$$
Adding a multiple of one column to another does not change the determinant, so
$$\begin{vmatrix} a_1 & b_1 & a_1+b_1+c_1 \\ a_2 & b_2 & a_2+b_2+c_2 \\ a_3 & b_3 & a_3+b_3+c_3 \end{vmatrix} = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}.$$
