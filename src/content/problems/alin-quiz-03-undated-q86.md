---
id: 'alin-quiz-03-undated-q86'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 86
question_label: 'B.2'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 3
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
  - 'The key accepts both BENAR and SALAH depending on the argument, because the zero combination is not an eigenvector.'
---

## Problem

Diketahui $v$ dan $u$ vektor eigen dari $A$ apakah $kv + lu$ juga vektor eigen dari $A$ untuk setiap $k$ dan $l$?

## Hint

Apply $A$ to the combination. What if the combination is zero?

## Solution

If $u$ and $v$ lie in the same eigenspace $E_\lambda$, then $A(kv + lu) = \lambda(kv + lu)$, so the answer is yes whenever $kv + lu \neq 0$. For $k = l = 0$ the combination is the zero vector, which is not an eigenvector, and if $u, v$ are dependent there are other pairs giving zero. If $u$ and $v$ come from *different* eigenspaces, the combination is generally not an eigenvector (for example, with $A = \operatorname{diag}(1,2)$, $u = (1,0)$, $v = (0,1)$ and $k = l = 1$, $A(u+v) = (1,2)$ is not a multiple of $(1,1)$).

## Rubric Notes

Official answer (verbatim from the key): both answers are accepted with a proper argument.

**BENAR.** "$A(kv + lu) \to Aw \to kAv + lAu \to k\lambda v + k\lambda v \to \lambda(kv + lu) \Rightarrow A(kv + lu) = \lambda(kv + lu)$. $kv + lu$ juga merupakan vektor eigen yang bersesuaian dengan nilai eigen dari $A$."

**SALAH.** "saat $k=0$ dan $l=0$, $kv$ dan $lu$ bukan vektor eigen"
