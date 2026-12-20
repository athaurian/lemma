---
id: "alin-uas-jawab-pg-uas-1-q55"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 55
question_label: "55"
points: 1
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "$T : \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\mapsto 0$"
  - key: "b"
    text: "$T : \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\mapsto a + b + 3c - 2d$"
  - key: "c"
    text: "$T(A) = \\det(A)$"
  - key: "d"
    text: "$T : A \\mapsto \\operatorname{trace}(2A)$"
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 18)"
has_diagram: false
---

## Problem

Diberikan fungsi $T$ yang memetakan matriks $2 \times 2$ ke himpunan bilangan nyata. Berikut ini yang **bukan** transformasi linier adalah...

a. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto 0$

b. $T : \begin{pmatrix} a & b \\ c & d \end{pmatrix} \mapsto a + b + 3c - 2d$

c. $T(A) = \det(A)$

d. $T : A \mapsto \operatorname{trace}(2A)$

## Hint

Check additivity: is $\det(A + B) = \det(A) + \det(B)$?

## Solution

The answer is **c**. The determinant is not additive or homogeneous of degree one: with $A = B = I_2$, $\det(A + B) = \det(2I_2) = 4$, while $\det(A) + \det(B) = 2$. The zero map (a) is linear, $a + b + 3c - 2d$ (b) is a linear form in the entries, and $A \mapsto \operatorname{trace}(2A) = 2\operatorname{trace}(A)$ (d) is linear.

## Rubric Notes

Source markings: **c** is highlighted (the intended answer), the saved answer is b.
