---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q160.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

Find the determinant of the following matrix.
$$\begin{bmatrix} a & b & b & b \\ b & a & b & b \\ b & b & a & b \\ b & b & b & a \end{bmatrix}$$

## Hint

Add columns 2, 3 and 4 to column 1, take out the common factor, then subtract the first row from the others.

## Solution

Let $A$ be the given matrix. Apply $C_1 \leftarrow C_1 + C_2 + C_3 + C_4$. The first column becomes $[a+3b, a+3b, a+3b, a+3b]^T$, so
$$\det(A) = (a+3b)\begin{vmatrix} 1 & b & b & b \\ 1 & a & b & b \\ 1 & b & a & b \\ 1 & b & b & a \end{vmatrix}.$$
Apply $R_2 \leftarrow R_2 - R_1$, $R_3 \leftarrow R_3 - R_1$, $R_4 \leftarrow R_4 - R_1$:
$$= (a+3b)\begin{vmatrix} 1 & b & b & b \\ 0 & a-b & 0 & 0 \\ 0 & 0 & a-b & 0 \\ 0 & 0 & 0 & a-b \end{vmatrix} = (a+3b)(a-b)^3.$$
Column and row additions do not change the determinant, so this is the value of $\det(A)$.
