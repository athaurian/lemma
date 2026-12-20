---
id: 'alin-quiz-03-undated-q77'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 77
question_label: 'B.D'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 6)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
---

## Problem

Diketahui $A$ dapat didiagonalkan, apakah $A^T$ juga dapat didiagonalkan?

## Hint

Start from $A = PDP^{-1}$ and transpose both sides.

## Solution

Yes. If $A = PDP^{-1}$ with $D$ diagonal and $P$ invertible, then $A^T = (P^{-1})^T D P^T$. Set $Q = (P^T)^{-1}$, which is invertible. Then $Q^{-1} = P^T$ and $A^T = Q^{-1} D Q$, that is $A^T$ is similar to the diagonal matrix $D$ (equivalently, $Q A^T Q^{-1} = D$). Hence $A^T$ is diagonalizable with the same eigenvalues.

## Rubric Notes

Official answer (verbatim from the key): **Bisa.** "$A$ dapat didiagonalkan maka terdapat $P$ di mana: $AP = PD \Rightarrow P^{-1}AP = ID \Rightarrow (P^{-1}AP)^T = D^T \Rightarrow P^T A^T (P^{-1})^T = D^T$. Misalkan $P^T = Q^{-1} \Rightarrow Q^{-1} A^T Q = D^T = D \Rightarrow A^T$ dapat didiagonalkan dengan $Q$ yaitu $(P^T)^{-1}$."
