---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q153"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 27
question_label: "27"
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

$$\begin{vmatrix} a_1+b_1 & a_1-b_1 & c_1 \\ a_2+b_2 & a_2-b_2 & c_2 \\ a_3+b_3 & a_3-b_3 & c_3 \end{vmatrix} = -2\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$$

## Hint

Use linearity in the first column by writing it as the sum of the column of $a_i$ and the column of $b_i$, and similarly for the second column.

## Solution

Write $a = (a_1,a_2,a_3)^T$, $b = (b_1,b_2,b_3)^T$, $c = (c_1,c_2,c_3)^T$. The left side is $\det(a+b,\ a-b,\ c)$. By linearity in the first column,
$$\det(a+b,\ a-b,\ c) = \det(a,\ a-b,\ c) + \det(b,\ a-b,\ c).$$
Applying linearity in the second column to each term,
$$= \det(a,a,c) - \det(a,b,c) + \det(b,a,c) - \det(b,b,c).$$
The first and last determinants have a repeated column, so they are zero, and $\det(b,a,c) = -\det(a,b,c)$. Hence
$$\det(a+b,\ a-b,\ c) = -2\det(a,b,c) = -2\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}.$$
