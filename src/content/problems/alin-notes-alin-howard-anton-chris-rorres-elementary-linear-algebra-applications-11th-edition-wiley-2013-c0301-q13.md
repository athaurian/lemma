---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-14, express the matrix as a product of elementary matrices, and then describe the effect of multiplication by $A$ in terms of shears, compressions, expansions, and reflections.

$$A = \begin{bmatrix} 0 & -2 \\ 4 & 0 \end{bmatrix}$$

## Hint

Row-reduce $A$ to the identity, recording each elementary row operation, then invert the product. A row interchange is a reflection.

## Solution

Row-reduce $A$:

$$\begin{bmatrix} 0 & -2 \\ 4 & 0 \end{bmatrix} \xrightarrow{R_1 \leftrightarrow R_2} \begin{bmatrix} 4 & 0 \\ 0 & -2 \end{bmatrix} \xrightarrow{\tfrac{1}{4}R_1} \begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix} \xrightarrow{-\tfrac{1}{2}R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

The elementary matrices are

$$E_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad E_2 = \begin{bmatrix} 1/4 & 0 \\ 0 & 1 \end{bmatrix}, \qquad E_3 = \begin{bmatrix} 1 & 0 \\ 0 & -1/2 \end{bmatrix},$$

so $E_3 E_2 E_1 A = I$ and

$$A = E_1^{-1} E_2^{-1} E_3^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -2 \end{bmatrix}.$$

Splitting the last factor,

$$A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}.$$

Reading from right to left, multiplication by $A$ has the same effect as:

1. a reflection about the $x$-axis
2. an expansion by a factor $2$ in the $y$-direction
3. an expansion by a factor $4$ in the $x$-direction
4. a reflection about the line $y = x$
