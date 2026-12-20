---
id: "alin-quiz-02-2023-q36"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: '$det(adj(A)\, B\, adj(A)) = 0$'
  - key: 'b'
    text: '$B$ adalah matriks simetris'
  - key: 'c'
    text: '$adj(A)\, C\, adj(A)$ adalah matriks diagonal'
  - key: 'd'
    text: '$B$ memiliki invers'
correct_choice: "a"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

$A$, $B$, $C$ adalah matriks berordo $4 \times 4$. Jika $A$ dan $C$ memiliki invers, $B$ adalah matriks diagonal, dan $ABA = C$, manakah pernyataan di bawah ini yang salah

a. $det(adj(A)\, B\, adj(A)) = 0$

b. $B$ adalah matriks simetris

c. $adj(A)\, C\, adj(A)$ adalah matriks diagonal

d. $B$ memiliki invers

## Hint

From $C = ABA$ with $A$ and $C$ invertible, take determinants to learn $\det(B)$. Then use $A\, adj(A) = \det(A) I$.

## Solution

Taking determinants of $C = ABA$: $\det(C) = \det(A)^2 \det(B) \neq 0$, so $\det(B) \neq 0$ and $B$ is invertible (d true). A diagonal matrix equals its transpose, so $B$ is symmetric (b true).

For c: $adj(A)\, C\, adj(A) = adj(A) A B A adj(A) = (\det(A) I) B (\det(A) I) = \det(A)^2 B$, which is diagonal (c true).

For a: $\det(adj(A) B adj(A)) = \det(adj A)^2 \det(B)$ is a product of nonzero factors, hence nonzero, so the claimed equality to $0$ is false. Answer a.

## Rubric Notes

Moodle review: Question 36, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $det(adj(A)\, B\, adj(A)) = 0$