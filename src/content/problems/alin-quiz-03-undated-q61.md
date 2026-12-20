---
id: 'alin-quiz-03-undated-q61'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 61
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
correct_choice: 'BENAR'
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 2)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Vektor $u$ dan $v$ adalah vektor-vektor eigen dari $A$ dari ruang eigen yang berbeda, maka $\{u,v\}$ bebas linear.

## Hint

Suppose $u = kv$ and apply $A$ to both sides. The two eigenvalues must then coincide.

## Solution

Let $Au = \lambda_1 u$ and $Av = \lambda_2 v$ with $u,v \neq 0$ and $\lambda_1 \neq \lambda_2$. Suppose $c_1 u + c_2 v = 0$. Applying $A$ gives $c_1 \lambda_1 u + c_2 \lambda_2 v = 0$. Subtract $\lambda_1(c_1 u + c_2 v) = 0$: $c_2(\lambda_2 - \lambda_1)v = 0$. Since $v \neq 0$ and $\lambda_2 \neq \lambda_1$, $c_2 = 0$, and then $c_1 u = 0$ gives $c_1 = 0$. Hence $\{u,v\}$ is linearly independent.

## Rubric Notes

Official answer (verbatim from the key, notation normalized): **BENAR**.

"$p \to q$ kita coba buktikan dengan kontraposisi $\sim q \to \sim p$. Membuktikan bahwa jika $u$ dan $v$ tidak bebas linear, maka $u$ dan $v$ berada pada ruang eigen yang sama. Jika bergantung linear maka $u = kv$ untuk $k \in R$ tidak sama dengan 0. Misal $u$ bersesuaian dengan nilai eigen $a$, maka $Au = au \Rightarrow Akv = akv \Rightarrow kAv = kav \Rightarrow Av = av$. $v$ vektor eigen dengan nilai eigen $a$ $\Rightarrow$ $u$ dan $v$ berada pada ruang eigen yang sama."
