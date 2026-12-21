---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 8
question_label: "4.7 Exercise 8"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, find the vector form of the general solution of the linear system $A\mathbf{x} = \mathbf{b}$, and then use that result to find the vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

(a) $\begin{aligned} x_1 - 2x_2 + x_3 + 2x_4 &= -1 \\ 2x_1 - 4x_2 + 2x_3 + 4x_4 &= -2 \\ -x_1 + 2x_2 - x_3 - 2x_4 &= 1 \\ 3x_1 - 6x_2 + 3x_3 + 6x_4 &= -3 \end{aligned}$

(b) $\begin{aligned} x_1 + 2x_2 - 3x_3 + x_4 &= 4 \\ -2x_1 + x_2 + 2x_3 + x_4 &= -1 \\ -x_1 + 3x_2 - x_3 + 2x_4 &= 3 \\ 4x_1 - 7x_2 - 5x_4 &= -5 \end{aligned}$

## Hint

Reduce the augmented matrix, then name the free variables as parameters.

## Solution

**(a)** Every equation is a scalar multiple of the first, so the system is just $x_1 - 2x_2 + x_3 + 2x_4 = -1$. With $x_2 = r$, $x_3 = s$, $x_4 = t$,

$$\mathbf{x} = \begin{bmatrix} -1 \\ 0 \\ 0 \\ 0 \end{bmatrix} + r\begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} -2 \\ 0 \\ 0 \\ 1 \end{bmatrix}, \qquad \text{and for } A\mathbf{x} = \mathbf{0}: \quad \mathbf{x} = r\begin{bmatrix} 2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + s\begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} -2 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$

**(b)** Reducing the augmented matrix gives $x_1 = \tfrac{6}{5} + \tfrac{7}{5}x_3 + \tfrac{1}{5}x_4$ and $x_2 = \tfrac{7}{5} + \tfrac{4}{5}x_3 - \tfrac{3}{5}x_4$. With $x_3 = r$ and $x_4 = s$,

$$\mathbf{x} = \begin{bmatrix} 6/5 \\ 7/5 \\ 0 \\ 0 \end{bmatrix} + r\begin{bmatrix} 7/5 \\ 4/5 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 1/5 \\ -3/5 \\ 0 \\ 1 \end{bmatrix}, \qquad \text{and for } A\mathbf{x} = \mathbf{0}: \quad \mathbf{x} = r\begin{bmatrix} 7/5 \\ 4/5 \\ 1 \\ 0 \end{bmatrix} + s\begin{bmatrix} 1/5 \\ -3/5 \\ 0 \\ 1 \end{bmatrix}.$$
