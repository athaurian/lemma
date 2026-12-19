---
id: "dm2-preclass-quiz-07-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 07 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-07"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 3
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice:
  - "SALAH"
  - "SALAH"
  - "SALAH"
  - "SALAH"
  - "BENAR"
  - "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 07_ Attempt review.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "Six BENAR/SALAH statements. The recorded answers are listed in correct_choice in printed order."
  - "The source draws every formula as vector outlines with no text layer. Formulas were transcribed from 300 DPI page renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tentukan BENAR atau SALAH untuk setiap pernyataan berikut.

1. Relasi yang **tidak irefleksif** pasti **refleksif**.
2. Relasi yang **tidak simetri**, pasti **asimetri** atau **antisimetri**.
3. Relasi yang bersifat **asimetri** belum tentu bersifat **irefleksif**.
4. Pada representasi matriks dari relasi **antisimetri**, nilai setiap *cell* $i, j$ selalu berkebalikan dengan *cell* $j, i$.
5. Invers dari relasi yang bersifat **transitif** akan menghasilkan relasi **transitif** juga.
6. Jika relasi $R$ adalah relasi kosong ($R = \emptyset$) pada himpunan tak kosong $A$, maka relasi $R$ ini **tidak transitif**.

## Hint

For a statement that claims an implication, try to prove it first and look for a small counterexample if the proof gets stuck. For statement 6, check the definition of transitivity when the relation has no pairs at all.

## Solution

1. **SALAH.** Not irreflexive only means that at least one $(a,a)$ is in $R$, while reflexive requires $(a,a)$ for every $a$. On $A = \{1, 2\}$, $R = \{(1,1)\}$ is neither irreflexive nor reflexive.

2. **SALAH.** On $A = \{1, 2, 3\}$ take $R = \{(1,2), (2,1), (1,3)\}$. It is not symmetric because $(3,1) \notin R$, and it is neither asymmetric nor antisymmetric since both $(1,2)$ and $(2,1)$ occur.

3. **SALAH.** Asymmetry always forces irreflexivity: if $(a,a) \in R$, then applying asymmetry with $b = a$ would give $(a,a) \notin R$, a contradiction. So an asymmetric relation is necessarily irreflexive.

4. **SALAH.** Antisymmetry only forbids $M_{ij} = M_{ji} = 1$ for $i \neq j$, so both entries may be $0$ at the same time. The empty relation is antisymmetric and every pair of cells is $0, 0$.

5. **BENAR.** If $R$ is transitive and $(a,b), (b,c) \in R^{-1}$, then $(b,a), (c,b) \in R$, so transitivity gives $(c,a) \in R$, that is $(a,c) \in R^{-1}$. Hence $R^{-1}$ is transitive.

6. **SALAH.** The empty relation is transitive vacuously, because the condition has no witnesses. Also $R \circ R = \emptyset \subseteq R$.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 15.00/15.00 (Question 4, state Correct).

Official answers, in printed order: 1 SALAH, 2 SALAH, 3 SALAH, 4 SALAH, 5 BENAR, 6 SALAH.

Statements 1-4 and 6 were confirmed with small counterexamples in Python. Statement 5 was proved directly.
