---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 147
question_label: "4.8 Exercise 28"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q147.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 27–28, find a general solution of the system, and use that solution to find a general solution of the associated homogeneous system and a particular solution of the given system.
$$\begin{bmatrix} 9 & -3 & 5 & 6 \\ 6 & -2 & 3 & 1 \\ 3 & -1 & 3 & 14 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 4 \\ 5 \\ -8 \end{bmatrix}$$

## Hint

Reduce the augmented matrix, then split the general solution into the parameter part (homogeneous) and the constant part (particular).

## Solution

Reducing the augmented matrix gives $x_4 = t$, $x_3 = -7 - 9t$, $x_2 = s$, $x_1 = \frac{13}{3} + \frac{1}{3}s + \frac{13}{3}t$. Hence
$$\mathbf{x} = \begin{bmatrix} \frac{13}{3} \\ 0 \\ -7 \\ 0 \end{bmatrix} + s\begin{bmatrix} \frac{1}{3} \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} \frac{13}{3} \\ 0 \\ -9 \\ 1 \end{bmatrix} = \begin{bmatrix} \frac{13}{3} \\ 0 \\ -7 \\ 0 \end{bmatrix} + s\begin{bmatrix} 1 \\ 3 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} 13 \\ 0 \\ -27 \\ 3 \end{bmatrix}.$$
A general solution of the homogeneous system is
$$s\begin{bmatrix} 1 \\ 3 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} 13 \\ 0 \\ -27 \\ 3 \end{bmatrix},$$
and a particular solution is $\left(\frac{13}{3}, 0, -7, 0\right)$.
