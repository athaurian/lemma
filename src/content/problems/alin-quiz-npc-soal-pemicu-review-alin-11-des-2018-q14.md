---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q14"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 14
question_label: "14"
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Tentukan apakah 3 adalah nilai eigen untuk matriks $A$,

$$A = \begin{bmatrix} 4 & 2 & 3 \\ -1 & 1 & -3 \\ 2 & 4 & 9 \end{bmatrix}.$$

## Hint

A number $\lambda$ is an eigenvalue exactly when $\det(A - \lambda I) = 0$.

## Solution

Compute $A - 3I$:

$$A - 3I = \begin{bmatrix} 1 & 2 & 3 \\ -1 & -2 & -3 \\ 2 & 4 & 6 \end{bmatrix}.$$

Its second row is $-1$ times the first row, so it is singular and

$$\det(A - 3I) = 0.$$

Hence $3$ **is** an eigenvalue of $A$.

The eigenvectors for $\lambda = 3$ satisfy $v_1 + 2v_2 + 3v_3 = 0$ (all three rows reduce to this), so the eigenspace is

$$E_3 = \operatorname{span}\left\{ \begin{bmatrix} -2 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} -3 \\ 0 \\ 1 \end{bmatrix} \right\}.$$

For example $A(-2, 1, 0)^T = (-6, 3, 0)^T = 3(-2, 1, 0)^T$.