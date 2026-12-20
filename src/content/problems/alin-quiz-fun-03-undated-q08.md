---
id: "alin-quiz-fun-03-undated-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 3 Aljabar Linier"
paper_slug: "alin-quiz-fun-03-undated"
question_number: 8
question_label: "8"
language: "id"
topics:
  - "vector-spaces"
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/3. Pembahasan Fun Quiz 3 Alin.pdf (p. 14)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the problem statement and answer are recovered from the pembahasan slides."
  - "The source writes Coll(A), presumably Col(A)."
  - "The slides are dated 26 April 2021 but print no academic year or term."
---

## Problem

Ruang $\operatorname{Null}(A)$ dan $\operatorname{Coll}(A)$ saling komplemen ortogonal di $R^n$.

## Hint

Which subspace of $R^n$ is orthogonal to $\operatorname{Null}(A)$? Compare dimensions: $\dim \operatorname{Null}(A) + \dim \operatorname{Row}(A) = n$.

## Solution

Since $Ax = 0$ says exactly that $x$ is orthogonal to every row of $A$, the orthogonal complement of $\operatorname{Null}(A)$ in $R^n$ is $\operatorname{Row}(A)$. The rank-nullity theorem gives the complementary dimensions, so $R^n = \operatorname{Null}(A) \oplus \operatorname{Row}(A)$.

The column space is in $R^m$, and its orthogonal complement in $R^m$ is $\operatorname{Null}(A^T)$. Even for a square matrix the column space can differ from the row space: $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ has $\operatorname{Null}(A) = \operatorname{span}\{(1,0)\}$ and $\operatorname{Row}(A) = \operatorname{span}\{(0,1)\}$, while $\operatorname{Col}(A) = \operatorname{span}\{(1,0)\}$. The printed name is $\operatorname{Coll}(A)$, presumably $\operatorname{Col}(A)$. The statement is SALAH.

## Rubric Notes

Official answer (verbatim): **SALAH**. Alasan: Yang saling komplemen ortogonal dengan $Null(A)$ di $R^n$ adalah $Row(A)$. Pembuktian di slide RHKD hal 82.
