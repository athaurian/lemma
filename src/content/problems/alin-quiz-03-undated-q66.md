---
id: 'alin-quiz-03-undated-q66'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 66
question_label: 'B.1'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 3)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Diberikan matriks $A$ dan nilai eigen $k$. Bagaimana prosedur menentukan ruang eigen $E_k$ dan basisnya?

## Hint

The eigenspace is the null space of $A - kI$. Solve the homogeneous system and read off a basis from its general solution.

## Solution

Compute $A - kI$ and solve the homogeneous system $(A - kI)x = 0$ by row reduction. The solution set $E_k = \operatorname{Null}(A - kI)$ is the eigenspace. Write the general solution as $x = t_1 w_1 + \cdots + t_r w_r$ with $t_i$ free parameters and $w_i$ linearly independent. Then $\{w_1,\dots,w_r\}$ is a basis of $E_k$ and $\dim E_k = r = n - \operatorname{rank}(A - kI)$.

## Rubric Notes

Official answer (verbatim from the key):

Prosedur Ruang Eigen:
- Bentuk SPL $(A-kI)x = 0$
- Selesaikan SPL di atas
- Himpunan semua solusi SPL di atas merupakan ruang eigen

Prosedur basis:
- Tentukan solusi umum SPL
- Tentukan bentuk solusi umum dalam kombinasi linear vektor yang bebas linear
- Vektor2 bebas linear tersebut merupakan basis ruang eigen
