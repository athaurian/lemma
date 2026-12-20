---
id: 'alin-quiz-03-undated-q84'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 84
question_label: 'A.5'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'true-false'
choices:
  - key: 'BENAR'
    text: 'BENAR'
  - key: 'SALAH'
    text: 'SALAH'
correct_choice: 'BENAR'
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
---

## Problem

Jika $A$ dapat didiagonalkan, maka $A^T$ juga dapat didiagonalkan.

## Hint

Transpose $A = PDP^{-1}$.

## Solution

True. From $A = PDP^{-1}$ we get $A^T = (P^{-1})^T D P^T$. With $Q = (P^T)^{-1}$ this is $A^T = Q^{-1} D Q$, so $A^T$ is similar to the diagonal matrix $D$ and is diagonalizable.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "$A$ dapat didiagonalkan maka terdapat $P$ di mana: $AP = PD \Rightarrow P^{-1}AP = ID \Rightarrow (P^{-1}AP)^T = D^T \Rightarrow P^T A^T (P^{-1})^T = D^T$. Misalkan $P^T = Q^{-1} \Rightarrow Q^{-1} A^T Q = D^T = D \Rightarrow A^T$ dapat didiagonalkan dengan $Q$ yaitu $(P^T)^{-1}$."
