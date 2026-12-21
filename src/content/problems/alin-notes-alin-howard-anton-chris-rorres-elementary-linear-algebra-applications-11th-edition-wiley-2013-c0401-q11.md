---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, find the least squares quadratic fit $y = a_0 + a_1x + a_2x^2$ to the data points, and show that the result is reasonable by graphing the fitted curve and plotting the data in the same coordinate system.

3. $(2, 0), (3, -10), (5, -48), (6, -76)$

## Hint

The design matrix has rows $(1, x_i, x_i^2)$. Solve $M^TM\mathbf{a} = M^T\mathbf{y}$.

## Solution

The design matrix and data vector are
$$M = \begin{bmatrix} 1 & 2 & 4 \\ 1 & 3 & 9 \\ 1 & 5 & 25 \\ 1 & 6 & 36 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} 0 \\ -10 \\ -48 \\ -76 \end{bmatrix}.$$
The normal system is
$$\begin{aligned} 4a_0 + 16a_1 + 74a_2 &= -134 \\ 16a_0 + 74a_1 + 376a_2 &= -726 \\ 74a_0 + 376a_1 + 2018a_2 &= -4026 \end{aligned}$$
with solution $a_0 = 2$, $a_1 = 5$, $a_2 = -3$. Thus
$$y = 2 + 5x - 3x^2.$$
All four data points lie exactly on this parabola ($2+10-12=0$, $2+15-27=-10$, $2+25-75=-48$, $2+30-108=-76$), so the fit reproduces the data perfectly.
