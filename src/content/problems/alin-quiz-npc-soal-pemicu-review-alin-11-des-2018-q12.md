---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q12"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 12
question_label: "12"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "The source prints 'parabola yang yang paling fit'; the statement keeps the doubled word verbatim."
---

## Problem

Diberikan titik-titik $(x_1, y_1), (x_2, y_2), \ldots, (x_n, y_n)$. Jelaskan bagaimana menentukan persamaan parabola yang yang paling fit menyajikan data tersebut.

## Hint

A parabola has three parameters, $y = a_0 + a_1x + a_2x^2$. Minimize the error over the parameters by solving a normal-equations system.

## Solution

Write the parabola as $y = a_0 + a_1x + a_2x^2$ and let $\mathbf{c} = (a_0, a_1, a_2)^T$. For the data points build the $n \times 3$ Vandermonde matrix and the data vector

$$V = \begin{bmatrix} 1 & x_1 & x_1^2 \\ 1 & x_2 & x_2^2 \\ \vdots & \vdots & \vdots \\ 1 & x_n & x_n^2 \end{bmatrix}, \qquad \mathbf{y} = \begin{bmatrix} y_1 \\ y_2 \\ \vdots \\ y_n \end{bmatrix}.$$

The predicted values are $V\mathbf{c}$, so the best-fitting parabola minimizes $\|\mathbf{y} - V\mathbf{c}\|$. By the best approximation theorem the minimizer satisfies the normal equations

$$V^TV\mathbf{c} = V^T\mathbf{y}.$$

If at least three of the $x_i$ are distinct, $V$ has rank 3, $V^TV$ is invertible, and the coefficients are

$$\mathbf{c} = (V^TV)^{-1}V^T\mathbf{y}.$$

In practice:

1. Tabulate the sums $n$, $\sum x_i$, $\sum x_i^2$, $\sum x_i^3$, $\sum x_i^4$ and $\sum y_i$, $\sum x_iy_i$, $\sum x_i^2y_i$
2. Solve the $3 \times 3$ system

$$\begin{bmatrix} n & \sum x_i & \sum x_i^2 \\ \sum x_i & \sum x_i^2 & \sum x_i^3 \\ \sum x_i^2 & \sum x_i^3 & \sum x_i^4 \end{bmatrix} \begin{bmatrix} a_0 \\ a_1 \\ a_2 \end{bmatrix} = \begin{bmatrix} \sum y_i \\ \sum x_iy_i \\ \sum x_i^2y_i \end{bmatrix}.$$

3. Substitute $a_0, a_1, a_2$ back into $y = a_0 + a_1x + a_2x^2$

The same construction with a degree-$d$ polynomial replaces $V$ by an $n \times (d+1)$ Vandermonde matrix.