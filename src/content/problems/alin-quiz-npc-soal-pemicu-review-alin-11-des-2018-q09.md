---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q09"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 9
question_label: "9"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Berikan contoh basis $\mathbb{R}^3$ yang orthonormal selain $\{i, j, k\}$. Nyatakan $(0, 1, 1)$ relative terhadap basis tersebut.

## Hint

Rotate the standard basis in the $xy$-plane. In an orthonormal basis the coordinates of a vector are just its dot products with the basis vectors.

## Solution

Take

$$B = \left\{ \mathbf{u}_1 = \begin{bmatrix} \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} \\ 0 \end{bmatrix}, \mathbf{u}_2 = \begin{bmatrix} -\tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} \\ 0 \end{bmatrix}, \mathbf{u}_3 = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}.$$

Each vector has norm 1 and the pairwise dot products are 0, so $B$ is orthonormal, and three orthonormal vectors in $\mathbb{R}^3$ form a basis.

For an orthonormal basis, the coordinates of $\mathbf{v} = (0, 1, 1)$ are the dot products $\mathbf{v} \cdot \mathbf{u}_i$:

$$[\mathbf{v}]_B = \begin{bmatrix} 0 \cdot \tfrac{1}{\sqrt{2}} + 1 \cdot \tfrac{1}{\sqrt{2}} + 0 \\ 0 \cdot (-\tfrac{1}{\sqrt{2}}) + 1 \cdot \tfrac{1}{\sqrt{2}} + 0 \\ 0 + 0 + 1 \end{bmatrix} = \begin{bmatrix} \tfrac{1}{\sqrt{2}} \\ \tfrac{1}{\sqrt{2}} \\ 1 \end{bmatrix}.$$

Check: $\tfrac{1}{\sqrt{2}}\mathbf{u}_1 + \tfrac{1}{\sqrt{2}}\mathbf{u}_2 + \mathbf{u}_3 = (0, 1, 1)$.