---
id: "alin-quiz-fun-04-undated-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: "Menentukan vektor eigen yang bebas linier"
  - key: "b"
    text: "Menentukan invers"
  - key: "c"
    text: "Menentukan semua nilai eigen"
  - key: "d"
    text: "Menentukan matriks $D = P^{-1}AP$ yang entri diagonal utamanya adalah $\\lambda_1,\\lambda_2,\\lambda_3$."
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 16)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 16)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Option b is ambiguous as printed, since P inverse is used to form D. The official answer reads it as inverting A."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Berikut adalah prosedur melakukan diagonalisasi kecuali…

a. Menentukan vektor eigen yang bebas linier

b. Menentukan invers

c. Menentukan semua nilai eigen

d. Menentukan matriks $D = P^{-1}AP$ yang entri diagonal utamanya adalah $\lambda_1,\lambda_2,\lambda_3$.

## Hint

List the steps that produce $P$ and $D$ from $A$. Does any of them require $A$ to have an inverse?

## Solution

**b.** To diagonalize $A$ you find every eigenvalue of $A$, find a basis of linearly independent eigenvectors, put those eigenvectors in the columns of $P$, and compute $D = P^{-1}AP$, which is diagonal with the eigenvalues on its diagonal.

Determining the inverse of $A$ is not part of the procedure. Diagonalization does not require $A$ to be invertible: $\operatorname{diag}(1,0)$ is diagonalizable and singular. The inverse used in forming $D$ is the inverse of $P$, which exists because its columns are linearly independent.

## Rubric Notes

Official answer (verbatim): B.

Official reason (verbatim): Diagonalisasi tidak perlu memperhatikan invers.
