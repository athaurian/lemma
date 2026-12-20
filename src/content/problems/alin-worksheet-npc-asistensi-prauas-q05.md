---
id: "alin-worksheet-npc-asistensi-prauas-q05"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 5
question_label: "Slide 10"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\text{Row}(A)=\text{Row}(A^T)$'
  - key: "b"
    text: '$\text{Null}(A)$ ortogonal komplemen dengaan $\text{Null}(A^T)$'
  - key: "c"
    text: 'Himpunan kolom-kolom $A$ merupakan basis ortogonal'
  - key: "d"
    text: '$\text{Coll}(A) = \text{Row}(A)$'
correct_choice: "c"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 10-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
  - "Option b uses 'ortogonal komplemen' loosely. The answer key reads it as mutual orthogonality, while literally the orthogonal complement of {0} is the whole space."
---

## Problem

$A$ adalah matriks $n \times n$ yang mempunyai inverse, maka pernyataan berikut BENAR, kecuali..

a. $\text{Row}(A)=\text{Row}(A^T)$

b. $\text{Null}(A)$ ortogonal komplemen dengaan $\text{Null}(A^T)$

c. Himpunan kolom-kolom $A$ merupakan basis ortogonal

d. $\text{Coll}(A) = \text{Row}(A)$

## Hint

When $A$ is invertible, both its row space and its column space are all of $\mathbb{R}^n$, and both null spaces are trivial. Which option confuses a basis with an *orthogonal* basis?

## Solution

**Answer: c.** If $A$ is invertible then $\text{Row}(A) = \text{Coll}(A) = \mathbb{R}^n$ and $\text{Null}(A) = \text{Null}(A^T) = \{0\}$.

- a: true, both sides equal $\mathbb{R}^n$.
- b: true in the intended sense that the two null spaces are mutually orthogonal (both are $\{0\}$). Read literally as "orthogonal complements", the wording is imprecise: the orthogonal complement of $\{0\}$ is $\mathbb{R}^n$, not $\{0\}$.
- c: false in general, and the intended exception. The columns of an invertible matrix form a basis, but not necessarily an orthogonal one: the shear $A(x,y) = (x+y, y)$ is invertible, and its columns $(1,0)$ and $(1,1)$ are not orthogonal.
- d: true, since both spaces equal $\mathbb{R}^n$.

## Rubric Notes

Official answer printed on p. 11: Himpunan kolom-kolom A merupakan basis ortogonal.
