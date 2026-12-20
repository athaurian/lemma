---
id: 'alin-quiz-03-undated-q90'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 90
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
rubric_typo_suspected: true
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 9)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
  - 'The source key marks SALAH, but the statement is BENAR as printed (for every x implies for nonzero x). The official answer is kept verbatim and flagged.'
---

## Problem

Jika $Ax = ax$ untuk setiap vektor $x$, maka $a$ adalah nilai eigen untuk $A$.

## Hint

If the identity holds for every $x$, apply it to any nonzero $x$.

## Solution

Careful reading matters here. If $Ax = ax$ for *every* vector $x$, then take any nonzero $x$: the definition of an eigenvalue ("there exists $x \neq 0$ with $Ax = ax$") is satisfied, so $a$ is an eigenvalue. Indeed the hypothesis forces $A = aI$. The statement would be false if it said "for some vector $x$" (since $x = 0$ always works). The key marks it SALAH by treating $x = 0$ alone, but for every $x$ includes nonzero vectors, so the correct verdict is BENAR.

## Rubric Notes

Official answer (verbatim from the key): **SALAH**. "hanya berlaku ketika $x$ tidak sama dengan 0. Jika $x$ vektor 0 maka $x$ bukan vektor eigen, sehingga $a$ bukan nilai eigen."

[Verification Note: the hypothesis holds for every $x$, in particular for nonzero $x$, so $a$ is an eigenvalue. The key's objection only applies to the version "untuk suatu vektor $x$".]
