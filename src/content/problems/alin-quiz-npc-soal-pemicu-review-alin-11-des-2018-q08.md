---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q08"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 8
question_label: "8"
language: "id"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "Matrix entries were read from a 400 dpi render of the source; the second entry of the first row is negative."
---

## Problem

Periksa apakah matriks berikut ini orthogonal.

$$A = \begin{bmatrix} \frac{1}{\sqrt{2}} & \frac{-1}{\sqrt{18}} & \frac{-2}{3} \\ 0 & \frac{4}{\sqrt{18}} & \frac{1}{3} \\ \frac{1}{\sqrt{2}} & \frac{1}{\sqrt{18}} & \frac{2}{3} \end{bmatrix}$$

## Hint

A square matrix is orthogonal exactly when its columns (equivalently its rows) are orthonormal, that is, when $A^T A = I$.

## Solution

Let $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ be the columns of $A$. The matrix is orthogonal if and only if $A^TA = I$, meaning every column has norm 1 and distinct columns are orthogonal.

The norms are 1:

$$\|\mathbf{c}_1\|^2 = \tfrac{1}{2} + 0 + \tfrac{1}{2} = 1, \quad \|\mathbf{c}_2\|^2 = \frac{1 + 16 + 1}{18} = 1, \quad \|\mathbf{c}_3\|^2 = \frac{4 + 1 + 4}{9} = 1.$$

Two of the pairwise dot products vanish:

$$\mathbf{c}_1 \cdot \mathbf{c}_2 = -\frac{1}{\sqrt{36}} + 0 + \frac{1}{\sqrt{36}} = 0, \qquad \mathbf{c}_1 \cdot \mathbf{c}_3 = -\frac{2}{3\sqrt{2}} + 0 + \frac{2}{3\sqrt{2}} = 0.$$

But

$$\mathbf{c}_2 \cdot \mathbf{c}_3 = \frac{2}{3\sqrt{18}} + \frac{4}{3\sqrt{18}} + \frac{2}{3\sqrt{18}} = \frac{8}{3\sqrt{18}} = \frac{4\sqrt{2}}{9} \neq 0.$$

Hence $A^TA \neq I$ and $A$ is **not** orthogonal. (Checking rows gives the same conclusion, for example row 1 and row 2 have dot product $-\frac{4}{9} \neq 0$.)