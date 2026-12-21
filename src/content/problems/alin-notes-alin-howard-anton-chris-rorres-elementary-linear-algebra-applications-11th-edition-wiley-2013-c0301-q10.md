---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 4.11, Exercise Set 4.11"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es411"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 301 / book p. 287)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 9-10, determine whether the stated operators commute.

(a) A shear in the $y$-direction by a factor $1/4$ and a shear in the $y$-direction by a factor $3/5$.

(b) A shear in the $y$-direction by a factor $1/4$ and a shear in the $x$-direction by a factor $3/5$.

## Hint

Write the standard matrix of each shear and compare the two products.

## Solution

(a) Both operators are shears in the $y$-direction:

$$S_1 = \begin{bmatrix} 1 & 0 \\ 1/4 & 1 \end{bmatrix}, \qquad S_2 = \begin{bmatrix} 1 & 0 \\ 3/5 & 1 \end{bmatrix}.$$

Then

$$S_1 S_2 = S_2 S_1 = \begin{bmatrix} 1 & 0 \\ 17/20 & 1 \end{bmatrix},$$

so the operators commute.

(b) Here

$$S_y = \begin{bmatrix} 1 & 0 \\ 1/4 & 1 \end{bmatrix}, \qquad S_x = \begin{bmatrix} 1 & 3/5 \\ 0 & 1 \end{bmatrix}.$$

Then

$$S_y S_x = \begin{bmatrix} 1 & 3/5 \\ 1/4 & 23/20 \end{bmatrix}, \qquad S_x S_y = \begin{bmatrix} 23/20 & 3/5 \\ 1/4 & 1 \end{bmatrix}.$$

The products differ, so the operators do not commute.
