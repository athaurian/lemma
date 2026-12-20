---
id: "alin-uas-jawab-pg-uas-1-q18"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 18
question_label: "18"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$D^4$ (Ruang Vektor terdiri atas semua matriks diagonal $4 \\times 4$)"
  - key: "b"
    text: "Semua jawaban lain BENAR"
  - key: "c"
    text: "$M^{2 \\times 2}$"
  - key: "d"
    text: "$\\{ax^3 + bx^4 + cx^5 + dx^7 | a, b, c, d \\in R\\}$"
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 6)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 6)"
has_diagram: false
---

## Problem

Berikut ini ruang vektor yang isomorfis dengan $P^3$...

a. $D^4$ (Ruang Vektor terdiri atas semua matriks diagonal $4 \times 4$)

b. Semua jawaban lain BENAR

c. $M^{2 \times 2}$

d. $\{ax^3 + bx^4 + cx^5 + dx^7 | a, b, c, d \in R\}$

## Hint

$P^3$ is the space of polynomials of degree at most 3, so it has dimension 4. Compare dimensions.

## Solution

The answer is **b**. $P^3$ has dimension $4$ (basis $1, x, x^2, x^3$). Each of the other spaces has dimension $4$ as well: the diagonal $4 \times 4$ matrices (a) have $4$ free diagonal entries, $M^{2 \times 2}$ (c) has $4$ entries, and $\{ax^3 + bx^4 + cx^5 + dx^7\}$ (d) is spanned by four independent monomials. Every pair of vector spaces of the same finite dimension over the same field is isomorphic, so all of a, c and d are isomorphic to $P^3$.

## Rubric Notes

Source markings: **b** is highlighted and also saved. A handwritten note in the source rewrites $P^3$ as $a + bx + cx^2 + dx^3$.
