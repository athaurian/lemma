---
id: 'alin-quiz-03-undated-q96'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 96
question_label: 'B.2'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
  - 'The key accepts both BENAR and SALAH depending on the argument, because k = 0 gives the zero vector.'
---

## Problem

Diketahui $v$ vektor eigen dari matriks $A$, apakah $kv$ juga vektor eigen dari $A$ untuk setiap $k$?

## Hint

Multiply $Av = lambda v$ by $k$. What happens when $k = 0$?

## Solution

For $k \neq 0$ yes: $A(kv) = kAv = k\lambda v = \lambda(kv)$, so $kv$ is an eigenvector with the same eigenvalue. For $k = 0$, $kv = 0$, which is not an eigenvector by definition. Hence the precise answer is yes for every nonzero $k$, no for $k = 0$.

## Rubric Notes

Official answer (verbatim from the key): both answers are accepted with a proper argument.

**BENAR.** "$A(kv) \to Aw \to kAv \to k\lambda v \to \lambda(kv) \Rightarrow A(kv) = \lambda(kv)$. $kv$ juga merupakan vektor eigen yang bersesuaian dengan nilai eigen dari $A$."

**SALAH.** "ketika $k = 0$, $kv = 0 \to$ bukan vektor eigen"
