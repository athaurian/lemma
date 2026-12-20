---
id: 'alin-quiz-03-undated-q72'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 72
question_label: 'A.C'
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 5)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
  - 'The zero combination is excluded implicitly in the key''s BENAR answer.'
---

## Problem

Jika $u$ dan $v$ vektor-vektor eigen dari $A$ yang berasal dari ruang eigen yang sama, maka kombinasi linear $u$ dan $v$ juga vektor eigen.

## Hint

Both vectors satisfy $Ax = lambda x$. Apply $A$ to $ku + lv$.

## Solution

If $u,v \in E_\lambda$ then $Au = \lambda u$ and $Av = \lambda v$, so $A(ku + lv) = kAu + lAv = \lambda(ku + lv)$. Hence $ku + lv$ is an eigenvector with eigenvalue $\lambda$ whenever it is nonzero. Strictly speaking it is not an eigenvector when $ku + lv = 0$ (for instance $k = l = 0$), so the statement is true with the usual implicit convention that the combination is nonzero.

## Rubric Notes

Official answer (verbatim from the key): **BENAR**. "kombinasi linear $u$ dan $v$ masih berada dalam ruang eigen yang sama sehingga tetap merupakan vektor eigen. $A(kv + lu) \to Aw \to kAv + lAu \to k\lambda v + k\lambda v \to \lambda(kv + lu)$ $\Rightarrow A(kv + lu) = \lambda(kv + lu)$"
