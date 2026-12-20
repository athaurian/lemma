---
id: 'alin-quiz-03-undated-q73'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 73
question_label: 'A.D'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 5)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
---

## Problem

Sebuah vektor eigen dapat bersesuaian dengan dua nilai eigen berbeda.

## Hint

If $Av = kv$ and $Av = jv$ with $v \neq 0$, what follows for $k$ and $j$?

## Solution

False. If $v \neq 0$ is an eigenvector and $Av = kv = jv$, then $(k - j)v = 0$. Since $v \neq 0$, $k = j$. So one eigenvector determines exactly one eigenvalue. (The key words the same argument as $Av = Av \Rightarrow kv = jv \Rightarrow k = j$.)

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "Misal matriks $A$, $v$ merupakan vektor eigen $A$ yang bersesuaian dengan $k$ dan $j$. Maka: $Av = kv$ dan $Av = jv$ $\Rightarrow Av = Av$ $\Rightarrow kv = jv$ $\Rightarrow k = j$ atau $Av = jv \Rightarrow kAv = kjv \Rightarrow Akv = jkv$. Maka $kv$ adalah vektor eigen untuk nilai eigen $j$."
