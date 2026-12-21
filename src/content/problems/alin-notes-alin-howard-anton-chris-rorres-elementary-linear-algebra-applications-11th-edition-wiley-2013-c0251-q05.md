---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 5
question_label: "4.7 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 260 / book p. 246)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $x_1 = 3$, $x_2 = 0$, $x_3 = -1$, $x_4 = 5$ is a solution of a nonhomogeneous linear system $A\mathbf{x} = \mathbf{b}$ and that the solution set of the homogeneous system $A\mathbf{x} = \mathbf{0}$ is given by the formulas

$$x_1 = 5r - 2s, \quad x_2 = s, \quad x_3 = s + t, \quad x_4 = t.$$

(a) Find a vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

(b) Find a vector form of the general solution of $A\mathbf{x} = \mathbf{b}$.

## Hint

Rewrite the coordinate formulas as a linear combination of parameter vectors, then add the known particular solution for the nonhomogeneous system.

## Solution

**(a)** Substituting the formulas into a column vector,

$$\mathbf{x} = \begin{bmatrix} 5r - 2s \\ s \\ s + t \\ t \end{bmatrix} = r\begin{bmatrix} 5 \\ 0 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}.$$

**(b)** The general solution of $A\mathbf{x} = \mathbf{b}$ is the particular solution plus the general solution of the homogeneous system:

$$\mathbf{x} = \begin{bmatrix} 3 \\ 0 \\ -1 \\ 5 \end{bmatrix} + r\begin{bmatrix} 5 \\ 0 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}.$$
