---
id: 'alin-quiz-03-undated-q80'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 80
question_label: 'A.1'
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
correct_choice: 'SALAH'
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

Setiap dua vektor eigen dari $A$ pasti saling bebas linear.

## Hint

Consider $v$ and $2v$.

## Solution

False. Two eigenvectors sharing the same eigenspace need not be independent: if $Av = \lambda v$ then $A(2v) = \lambda(2v)$, but $\{v, 2v\}$ is dependent. What is true is that eigenvectors belonging to *distinct* eigenvalues are independent.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "belum tentu. misal $k$ nilai eigen, $v$ vektor eigen yang bersesuaian. $2v$ juga merupakan vektor eigen yang bersesuaian dengan $k$ karena $A(2v) = 2Av = 2kv$, $A(2v) = k(2v) \Rightarrow 2v$ juga bersesuaian."
