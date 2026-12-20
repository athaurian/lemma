---
id: 'alin-quiz-03-undated-q68'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 68
question_label: 'B.3'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 3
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
  - 'The key accepts both BENAR and SALAH depending on the argument, because the zero combination is not an eigenvector.'
---

## Problem

Jika $u$ dan $v$ berasal dari ruang eigen yang sama, apakah $ku + lv$ juga merupakan vektor eigen untuk setiap skalar $k$ dan $l$?

## Hint

Apply $A$ to $ku + lv$. What special case makes the result the zero vector?

## Solution

Let $Au = \lambda u$ and $Av = \lambda v$. Then $A(ku + lv) = kAu + lAv = \lambda(ku + lv)$. So $ku + lv$ is an eigenvector with eigenvalue $\lambda$ whenever $ku + lv \neq 0$. It is not an eigenvector for every pair of scalars: taking $k = l = 0$ gives the zero vector, and more generally any $k,l$ with $ku + lv = 0$ (possible when $u,v$ are dependent) give zero. Hence the precise answer is yes for all $k,l$ with $ku + lv \neq 0$, and no in the exceptional case $ku + lv = 0$.

## Rubric Notes

Official answer (verbatim from the key): both answers are accepted with a proper argument.

**BENAR.** "Misal matriks $A$, lambda nilai eigen dari $A$. $A(kv + lu) \to Aw \to kAv + lAu \to k\lambda v + k\lambda v \to \lambda(kv + lu)$ $\Rightarrow A(kv + lu) = \lambda(kv + lu)$. $kv + lu$ juga merupakan vektor eigen yang bersesuaian dengan nilai eigen dari $A$. (ingat bahwa kombinasi linearnya juga masih berada di dalam ruang yang sama)"

**SALAH.** "saat $k=0$ dan $l=0$, $kv$ dan $lu$ bukan vektor eigen"
