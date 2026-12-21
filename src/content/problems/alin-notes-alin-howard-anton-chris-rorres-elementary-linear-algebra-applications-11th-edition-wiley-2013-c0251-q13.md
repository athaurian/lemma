---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 13
question_label: "4.7 Exercise 13"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

(a) Use the methods of Examples 6 and 7 to find bases for the row space and column space of the matrix

$$A = \begin{bmatrix} 1 & -2 & 5 & 0 & 3 \\ -2 & 5 & -7 & 0 & -6 \\ -1 & 3 & -2 & 1 & -3 \\ -3 & 8 & -9 & 1 & -9 \end{bmatrix}$$

(b) Use the method of Example 9 to find a basis for the row space of $A$ that consists entirely of row vectors of $A$.

## Hint

Reduce $A$ to reduced row echelon form: the nonzero rows give a row-space basis and the pivot columns of $A$ give a column-space basis. For (b), keep the rows of $A$ that are pivot rows and discard the ones that are combinations of them.

## Solution

**(a)** The reduced row echelon form is

$$\begin{bmatrix} 1 & 0 & 11 & 0 & 3 \\ 0 & 1 & 3 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix},$$

so a row-space basis is $\{(1, 0, 11, 0, 3),\ (0, 1, 3, 0, 0),\ (0, 0, 0, 1, 0)\}$.

The leading 1's are in columns 1, 2, and 4, so a column-space basis is formed by columns 1, 2, and 4 of $A$:

$$\left\{\begin{bmatrix} 1 \\ -2 \\ -1 \\ -3 \end{bmatrix}, \begin{bmatrix} -2 \\ 5 \\ 3 \\ 8 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}\right\}.$$

**(b)** The first three rows of $A$ are linearly independent, and the fourth is their combination $\mathbf{r}_4 = \mathbf{r}_2 + \mathbf{r}_3$. Hence $\{\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3\}$ is a basis for the row space consisting of row vectors of $A$.
