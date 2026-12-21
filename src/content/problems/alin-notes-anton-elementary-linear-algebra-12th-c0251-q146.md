---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 146
question_label: "4.8 Exercise 27"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q146.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find a general solution of the system, and use that solution to find a general solution of the associated homogeneous system and a particular solution of the given system.
$$\begin{bmatrix} 3 & 4 & 1 & 2 \\ 6 & 8 & 2 & 5 \\ 9 & 12 & 3 & 10 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 3 \\ 7 \\ 13 \end{bmatrix}$$

## Hint

Reduce the augmented matrix, then split the general solution into the parameter part (homogeneous) and the constant part (particular).

## Solution

Reducing the augmented matrix gives $x_4 = 1$, $x_1 = \frac{1}{3} - \frac{4}{3}x_2 - \frac{1}{3}x_3$. Hence the general solution is
$$\mathbf{x} = \begin{bmatrix} \frac{1}{3} \\ 0 \\ 0 \\ 1 \end{bmatrix} + s\begin{bmatrix} -\frac{4}{3} \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -\frac{1}{3} \\ 0 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \frac{1}{3} \\ 0 \\ 0 \\ 1 \end{bmatrix} + s\begin{bmatrix} -4 \\ 3 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 3 \\ 0 \end{bmatrix}.$$
A general solution of the homogeneous system is
$$s\begin{bmatrix} -4 \\ 3 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 3 \\ 0 \end{bmatrix},$$
and a particular solution is $\left(\frac{1}{3}, 0, 0, 1\right)$.
