---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 117)"
rubric_files: []
has_diagram: false
---

## Problem

In the special case where matrix $A_{21}$ in Exercise 26 is zero, the matrix $A$ simplifies to

$$A = \begin{bmatrix} A_{11} & A_{12} \\ 0 & A_{22} \end{bmatrix}$$

which is said to be in block upper triangular form. Use the result of Exercise 26 to show that in this case

$$A^{-1} = \begin{bmatrix} A_{11}^{-1} & -A_{11}^{-1}A_{12}A_{22}^{-1} \\ 0 & A_{22}^{-1} \end{bmatrix}.$$

## Hint

Substitute $A_{21} = 0$ into the four formulas for $B_{11}$, $B_{12}$, $B_{21}$ and $B_{22}$ of Exercise 26.

## Solution

With $A_{21} = 0$ the formulas of Exercise 26 become

$$\begin{aligned} B_{11} &= (A_{11} - A_{12}A_{22}^{-1} \cdot 0)^{-1} = A_{11}^{-1} \\ B_{12} &= -B_{11}A_{12}A_{22}^{-1} = -A_{11}^{-1}A_{12}A_{22}^{-1} \\ B_{21} &= -A_{22}^{-1} \cdot 0 \cdot B_{11} = 0 \\ B_{22} &= (A_{22} - 0 \cdot A_{11}^{-1}A_{12})^{-1} = A_{22}^{-1} \end{aligned}$$

so

$$A^{-1} = \begin{bmatrix} A_{11}^{-1} & -A_{11}^{-1}A_{12}A_{22}^{-1} \\ 0 & A_{22}^{-1} \end{bmatrix}.$$

Directly checking,

$$\begin{bmatrix} A_{11} & A_{12} \\ 0 & A_{22} \end{bmatrix}\begin{bmatrix} A_{11}^{-1} & -A_{11}^{-1}A_{12}A_{22}^{-1} \\ 0 & A_{22}^{-1} \end{bmatrix} = \begin{bmatrix} I & -A_{12}A_{22}^{-1} + A_{12}A_{22}^{-1} \\ 0 & I \end{bmatrix} = I.$$
