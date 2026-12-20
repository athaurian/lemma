---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q06"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q06.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Tentukan contoh hasil kali dalam di $M^{2\times2}$. Tentukan contoh dua vektor tidak nol yang saling orthogonal.

## Hint

Read a $2 \times 2$ matrix as a vector with four entries and use the ordinary dot product on those entries.

## Solution

For $A, B \in M^{2\times2}$ define

$$\langle A, B \rangle = \operatorname{tr}(A^T B) = \sum_{i=1}^{2}\sum_{j=1}^{2} a_{ij}b_{ij}.$$

This is the dot product of the four entries of $A$ and $B$ arranged as vectors in $\mathbb{R}^4$, so it is symmetric, bilinear, and positive definite (with $\langle A, A \rangle = a_{11}^2 + a_{12}^2 + a_{21}^2 + a_{22}^2$). Hence it is an inner product on $M^{2\times2}$.

Two nonzero orthogonal matrices are

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix},$$

since $\langle A, B \rangle = 1\cdot0 + 0\cdot1 + 0\cdot0 + 0\cdot0 = 0$ while $A \neq 0$ and $B \neq 0$.