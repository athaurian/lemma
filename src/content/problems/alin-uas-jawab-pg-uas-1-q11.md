---
id: "alin-uas-jawab-pg-uas-1-q11"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-jawab-pg-2020"
question_number: 11
question_label: "11"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Untuk setiap skalar $k$, $(k\\mathbf{v} - \\operatorname{proj}_W \\mathbf{v})$ orthogonal dengan $W$"
  - key: "b"
    text: "Jika $\\mathbf{v} \\in W$, maka $\\operatorname{proj}_W \\mathbf{v} - \\mathbf{v} = \\mathbf{0}$"
  - key: "c"
    text: "Proyeksi orthogonal $\\mathbf{v}$ pada $W$ berada di $W^\\perp$ ($\\operatorname{proj}_W \\mathbf{v} \\in W^\\perp$)"
  - key: "d"
    text: "Jika $\\operatorname{proj}_W \\mathbf{v} - \\mathbf{v} = \\mathbf{0}$, maka $\\mathbf{v} = \\mathbf{0}$"
correct_choice: "c"
verification: "self-derived"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/JAWAB PG UAS (1).pdf (p. 4)"
has_diagram: false
audit_notes:
  - "No key marking. Statements a, c and d are all false as printed. c was chosen as the definitional error."
---

## Problem

Diberikan subruang $W$ dari ruang vektor $V$ dan $\mathbf{v} \in V$. Berikut ini pernyataan yang SALAH adalah...

a. Untuk setiap skalar $k$, $(k\mathbf{v} - \operatorname{proj}_W \mathbf{v})$ orthogonal dengan $W$

b. Jika $\mathbf{v} \in W$, maka $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$

c. Proyeksi orthogonal $\mathbf{v}$ pada $W$ berada di $W^\perp$ ($\operatorname{proj}_W \mathbf{v} \in W^\perp$)

d. Jika $\operatorname{proj}_W \mathbf{v} - \mathbf{v} = \mathbf{0}$, maka $\mathbf{v} = \mathbf{0}$

## Hint

The orthogonal projection of $\mathbf{v}$ on $W$ lands in $W$, while $\mathbf{v} - \operatorname{proj}_W \mathbf{v}$ is the piece that lies in $W^\perp$.

## Solution

The answer is **c**. By definition $\operatorname{proj}_W \mathbf{v} \in W$, and it is $\mathbf{v} - \operatorname{proj}_W \mathbf{v}$ that lies in $W^\perp$, so c is the definitional error. Statement b is true. Note that a is also false for $k \neq 1$ and d fails for any nonzero $\mathbf{v} \in W$, so the question has more than one false statement, but c is the one that misstates the projection's range.

## Rubric Notes

Source markings: no highlight, the saved answer is b (which is a true statement).
