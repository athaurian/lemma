---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 43
question_label: "9"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 201)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A23, Answers to Exercises)"
has_diagram: false
---

## Problem

Which of the following are linear combinations of
$$A = \begin{bmatrix} 4 & 0 \\ -2 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 2 \\ 1 & 4 \end{bmatrix}?$$

(a) $\begin{bmatrix} 6 & -8 \\ -1 & -8 \end{bmatrix}$

(b) $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$

(c) $\begin{bmatrix} -1 & 5 \\ 7 & 1 \end{bmatrix}$

## Hint

Compare entries: each matrix equation gives four scalar equations in $a$, $b$, $c$.

## Solution

Write $aA + bB + cC = \begin{bmatrix} 4a + b & -b + 2c \\ -2a + 2b + c & -2a + 3b + 4c \end{bmatrix}$.

(a) The system $4a + b = 6$, $-b + 2c = -8$, $-2a + 2b + c = -1$, $-2a + 3b + 4c = -8$ has the solution $a = 1$, $b = 2$, $c = -3$. So the matrix is $A + 2B - 3C$.

(b) The zero matrix is $0A + 0B + 0C$.

(c) The first three equations give $a = -7/12$, $b = 4/3$, $c = 19/6$, but the last equation fails: $-2a + 3b + 4c = 107/6 \neq 1$. So this matrix is not a linear combination.

## Rubric Notes

Official answer (Answers to Exercises, p. A23): 9. (a), (b)
