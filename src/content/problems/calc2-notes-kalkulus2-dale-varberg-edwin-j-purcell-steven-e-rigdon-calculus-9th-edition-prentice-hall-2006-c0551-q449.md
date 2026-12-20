---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q449"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 36
question_label: "11.4 Exercise 36"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

36. Show that the triangle in the plane with vertices $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$ has area equal to one-half the absolute value of the determinant

$$\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$$

## Hint

Translate the first vertex to the origin and compare with $\frac12|u_1v_2 - u_2v_1|$.

## Solution

Subtract the first row from the second and third. The determinant becomes

$$\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 - x_1 & y_2 - y_1 & 0 \\ x_3 - x_1 & y_3 - y_1 & 0 \end{vmatrix} = (x_2 - x_1)(y_3 - y_1) - (x_3 - x_1)(y_2 - y_1).$$

The edge vectors from $(x_1,y_1)$ are $\mathbf{u} = \langle x_2-x_1, y_2-y_1\rangle$ and $\mathbf{v} = \langle x_3-x_1, y_3-y_1\rangle$, and the triangle has area $\frac12|u_1v_2 - u_2v_1|$, exactly half the absolute value of the determinant above.
