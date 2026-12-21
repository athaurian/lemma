---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 1 & -3 \\ 4 & 6 \end{bmatrix}$$

## Hint

Row-reduce $A$ to the identity, recording each elementary row operation, then invert the product.

## Solution

Row-reduce $A$:

$$\begin{bmatrix} 1 & -3 \\ 4 & 6 \end{bmatrix} \xrightarrow{R_2 - 4R_1} \begin{bmatrix} 1 & -3 \\ 0 & 18 \end{bmatrix} \xrightarrow{\tfrac{1}{18}R_2} \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix} \xrightarrow{R_1 + 3R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

The elementary matrices are

$$E_1 = \begin{bmatrix} 1 & 0 \\ -4 & 1 \end{bmatrix}, \qquad E_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1/18 \end{bmatrix}, \qquad E_3 = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix},$$

so $E_3 E_2 E_1 A = I$ and

$$A = E_1^{-1} E_2^{-1} E_3^{-1} = \begin{bmatrix} 1 & 0 \\ 4 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 18 \end{bmatrix}\begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}.$$

Reading from right to left, multiplication by $A$ has the same effect as:

1. a shear in the $x$-direction by a factor $-3$
2. an expansion by a factor $18$ in the $y$-direction
3. a shear in the $y$-direction by a factor $4$
