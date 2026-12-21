---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 6
question_label: "4.7 Exercise 6"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $x_1 = -1$, $x_2 = 2$, $x_3 = 4$, $x_4 = -3$ is a solution of a nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$ and that the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$ is given by the formulas

$$x_1 = -3r + 4s, \quad x_2 = r - s, \quad x_3 = r, \quad x_4 = s.$$

(a) Find a vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

(b) Find a vector form of the general solution of $A\mathbf{x} = \mathbf{b}$.

## Hint

Read off the parameter vectors from the formulas, then add the particular solution.

## Solution

**(a)**

$$\mathbf{x} = \begin{bmatrix} -3r + 4s \\ r - s \\ r \\ s \end{bmatrix} = r\begin{bmatrix} -3 \\ 1 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 4 \\ -1 \\ 0 \\ 1 \end{bmatrix}.$$

**(b)**

$$\mathbf{x} = \begin{bmatrix} -1 \\ 2 \\ 4 \\ -3 \end{bmatrix} + r\begin{bmatrix} -3 \\ 1 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 4 \\ -1 \\ 0 \\ 1 \end{bmatrix}.$$
