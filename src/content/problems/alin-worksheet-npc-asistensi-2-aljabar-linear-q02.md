---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 2
question_label: "Slide 4"
points: null
language: "id"
topics:
  - "linear-systems"
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "Ada baris A yang merupakan kelipatan baris lain"
  - key: "b"
    text: "Ada dua baris yang identik"
  - key: "c"
    text: "Ada baris A yang merupakan jumlahan dari kelipatan baris-baris lain"
  - key: "d"
    text: "Ada dua baris yang ditukar posisinya"
  - key: "e"
    text: "Ada baris yang diperoleh dari baris lain dengan kelipatan skalar dan jumlahan"
correct_choice: "d"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Multiple-choice quiz slide. The next slide gives the answer d with a short explanation."
  - "The wording is loose: a zero row does not force two rows to be identical. The intended reading is which option does not describe a dependence scenario, so the source answer d is kept."
---

## Problem

Diberikan matriks A. Bentuk eselon baris tereduksinya mempunyai baris nol, maka dapat disimpulkan berikut ini KECUALI

a. Ada baris A yang merupakan kelipatan baris lain

b. Ada dua baris yang identik

c. Ada baris A yang merupakan jumlahan dari kelipatan baris-baris lain

d. Ada dua baris yang ditukar posisinya

e. Ada baris yang diperoleh dari baris lain dengan kelipatan skalar dan jumlahan

## Hint

A zero row in RREF means the rows of A are linearly dependent. Which option is a row operation that neither creates nor removes a dependence?

## Solution

A zero row in the RREF of A means that the rank of A is smaller than the number of rows, so the rows of A are linearly dependent: some row is a nontrivial linear combination of the others.

- (a) A row that is a multiple of another row is a special case of such a combination.
- (b) Two identical rows are also dependent, since one is a multiple of the other.
- (c) A row that is a sum of multiples of other rows is exactly a linear combination.
- (e) A row obtained from another by scalar multiplication and addition is again a linear combination.

Option (d), swapping two rows, is an elementary row operation that only changes their order. It preserves the row space and neither creates nor removes a linear dependence, so a zero row does not force two rows to have been swapped. Therefore the answer is **d**.