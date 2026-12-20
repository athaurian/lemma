---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q54"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 747, Answers to Exercises)"
has_diagram: false
---

## Problem

Find a matrix $K$ such that $AKB = C$ given that

$$A = \begin{bmatrix} 1 & 4 \\ -2 & 3 \\ 1 & -2 \end{bmatrix}, \quad B = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & -1 \end{bmatrix}, \quad C = \begin{bmatrix} 8 & 6 & -6 \\ 6 & -1 & 1 \\ -4 & 0 & 0 \end{bmatrix}.$$

## Hint

Set $Y = KB$ and solve $AY = C$ first. The first two rows of $A$ determine each column of $Y$, and the third row checks it.

## Solution

Write $Y = KB$, so $AY = C$. Let the $j$th column of $Y$ be $(y_{1j}, y_{2j})^T$ and the $j$th column of $C$ be $(c_{1j}, c_{2j}, c_{3j})^T$. The first two rows of $AY = C$ give

$$y_{1j} + 4y_{2j} = c_{1j}, \qquad -2y_{1j} + 3y_{2j} = c_{2j},$$

so $11y_{2j} = 2c_{1j} + c_{2j}$ and $y_{1j} = c_{1j} - 4y_{2j}$. For the three columns:

$$\begin{aligned} j = 1: \quad & y_{21} = \frac{16 + 6}{11} = 2, \quad y_{11} = 8 - 8 = 0 \\ j = 2: \quad & y_{22} = \frac{12 - 1}{11} = 1, \quad y_{12} = 6 - 4 = 2 \\ j = 3: \quad & y_{23} = \frac{-12 + 1}{11} = -1, \quad y_{13} = -6 + 4 = -2 \end{aligned}$$

Thus $Y = \begin{bmatrix} 0 & 2 & -2 \\ 2 & 1 & -1 \end{bmatrix}$, and the third row of $AY$ is $(0 - 4, 2 - 2, -2 + 2) = (-4, 0, 0)$, which matches the third row of $C$.

Now solve $KB = Y$. Writing $K = \begin{bmatrix} p & q \\ r & s \end{bmatrix}$,

$$KB = \begin{bmatrix} 2p & q & -q \\ 2r & s & -s \end{bmatrix},$$

so $p = 0$, $q = 2$, $r = 1$ and $s = 1$. Therefore

$$K = \begin{bmatrix} 0 & 2 \\ 1 & 1 \end{bmatrix}.$$

## Rubric Notes

Official answer key: $K = \begin{bmatrix} 0 & 2 \\ 1 & 1 \end{bmatrix}$.
