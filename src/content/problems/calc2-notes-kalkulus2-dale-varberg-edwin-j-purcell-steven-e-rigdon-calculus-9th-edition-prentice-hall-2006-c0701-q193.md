---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q193"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.9 Exercise 12"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q193.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 11-16, find the transformation from the $uv$-plane to the $xy$-plane and find the Jacobian. Assume that $x \ge 0$ and $y \ge 0$.

$$u = 2x - 3y,\ v = 3x - 2y$$

## Hint

Solve the linear system for $x$ and $y$, for instance by eliminating $y$ from $2u - 3v$.

## Solution

Treat $u = 2x - 3y$ and $v = 3x - 2y$ as a linear system. Its determinant is $\begin{vmatrix} 2 & -3 \\ 3 & -2 \end{vmatrix} = 5$, so

$$x = \frac{-2u + 3v}{5}, \qquad y = \frac{-3u + 2v}{5}.$$

The Jacobian is

$$J = \begin{vmatrix} -\frac{2}{5} & \frac{3}{5} \\ -\frac{3}{5} & \frac{2}{5} \end{vmatrix} = -\frac{4}{25} + \frac{9}{25} = \frac{1}{5}.$$

So $x = \frac{3v - 2u}{5}$, $y = \frac{2v - 3u}{5}$, with $J = \frac{1}{5}$.
