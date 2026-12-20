---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q155"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29–30, show that $\det(A) = 0$ without directly evaluating the determinant.

$$A = \begin{bmatrix} -2 & 8 & 1 & 4 \\ 3 & 2 & 5 & 1 \\ 1 & 10 & 6 & 5 \\ 4 & -6 & 4 & -3 \end{bmatrix}$$

## Hint

Compare the third row with the first two rows.

## Solution

Add the first two rows of $A$:
$$(-2,8,1,4) + (3,2,5,1) = (1,10,6,5),$$
which is exactly row 3. So $R_3 = R_1 + R_2$, meaning the rows of $A$ are linearly dependent. A square matrix whose rows are linearly dependent is singular. Therefore
$$\det(A) = 0.$$
