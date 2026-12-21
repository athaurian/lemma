---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 9-10, determine whether the stated operators commute.

(a) A reflection about the $x$-axis and a compression in the $x$-direction with factor $1/3$.

(b) A reflection about the line $y = x$ and an expansion in the $x$-direction with factor $2$.

## Hint

Two matrix operators commute exactly when their standard matrices commute. Compare the two products.

## Solution

(a) The standard matrices are

$$R_x = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}, \qquad C_x = \begin{bmatrix} 1/3 & 0 \\ 0 & 1 \end{bmatrix}.$$

Both products equal

$$R_x C_x = C_x R_x = \begin{bmatrix} 1/3 & 0 \\ 0 & -1 \end{bmatrix},$$

so the operators commute.

(b) The standard matrices are

$$R = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad E_x = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}.$$

Then

$$R E_x = \begin{bmatrix} 0 & 1 \\ 2 & 0 \end{bmatrix}, \qquad E_x R = \begin{bmatrix} 0 & 2 \\ 1 & 0 \end{bmatrix}.$$

The products differ, so the operators do not commute.
