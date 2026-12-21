---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 7
question_label: "4.7 Exercise 7"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 7–8, find the vector form of the general solution of the linear system $A\mathbf{x} = \mathbf{b}$, and then use that result to find the vector form of the general solution of $A\mathbf{x} = \mathbf{0}$.

(a) $\begin{aligned} x_1 - 3x_2 &= 1 \\ 2x_1 - 6x_2 &= 2 \end{aligned}$

(b) $\begin{aligned} x_1 + x_2 + 2x_3 &= 5 \\ x_1 + x_3 &= -2 \\ 2x_1 + x_2 + 3x_3 &= 3 \end{aligned}$

## Hint

Write the solution with the free variables as parameters. Setting the parameters to zero gives the particular solution, and the parameter terms are the general solution of $A\mathbf{x} = \mathbf{0}$.

## Solution

**(a)** The second equation is twice the first, so the system reduces to $x_1 = 1 + 3x_2$ with $x_2 = t$ free:

$$\mathbf{x} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} 3 \\ 1 \end{bmatrix}, \qquad \text{and for } A\mathbf{x} = \mathbf{0}: \quad \mathbf{x} = t\begin{bmatrix} 3 \\ 1 \end{bmatrix}.$$

**(b)** Subtracting the second equation from the first gives $x_2 + x_3 = 7$, and the third equation is the sum of the first two, so it adds no information. With $x_3 = t$,

$$\mathbf{x} = \begin{bmatrix} -2 \\ 7 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ -1 \\ 1 \end{bmatrix}, \qquad \text{and for } A\mathbf{x} = \mathbf{0}: \quad \mathbf{x} = t\begin{bmatrix} -1 \\ -1 \\ 1 \end{bmatrix}.$$
