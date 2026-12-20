---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 30
question_label: "30"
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

$$A = \begin{bmatrix} -4 & 1 & 1 & 1 & 1 \\ 1 & -4 & 1 & 1 & 1 \\ 1 & 1 & -4 & 1 & 1 \\ 1 & 1 & 1 & -4 & 1 \\ 1 & 1 & 1 & 1 & -4 \end{bmatrix}$$

## Hint

Look at the sum of the entries in any row, or add all the columns to the first one.

## Solution

Every row of $A$ contains one entry equal to $-4$ and four entries equal to $1$, so each row sums to $-4 + 4 = 0$. Therefore
$$A\begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}.$$
The nonzero vector $(1,1,1,1,1)^T$ lies in the null space of $A$, so $A$ is not invertible and
$$\det(A) = 0.$$
Equivalently, adding columns 2 through 5 to column 1 produces a zero column, which also forces the determinant to be zero.
