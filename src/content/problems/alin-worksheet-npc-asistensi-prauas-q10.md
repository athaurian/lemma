---
id: "alin-worksheet-npc-asistensi-prauas-q10"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 10
question_label: "Slide 19"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (p. 19)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Komposisi dua transformasi linear tidak komutatif tetapi asosiatif.

## Hint

Composition of linear maps corresponds to multiplication of their matrices. Which properties does matrix multiplication have?

## Solution

**Answer: True.** If $T_1$ and $T_2$ are linear transformations with matrices $M_1$ and $M_2$, then $T_2 \circ T_1$ has matrix $M_2M_1$. Matrix multiplication is associative, $(M_3M_2)M_1 = M_3(M_2M_1)$, so composition is associative.

It is not commutative in general. In $\mathbb{R}^2$, let $T_1$ be rotation by $90^\circ$ and $T_2$ be projection onto the $x$-axis. Then $T_2 \circ T_1$ sends $(x,y)$ to $(-y,0)$, while $T_1 \circ T_2$ sends $(x,y)$ to $(0,x)$. Applied to $(1,0)$ these give $(0,0)$ and $(0,1)$, so the two compositions differ.

The statement is read as "not commutative in general", which is true. Special pairs, such as a map composed with itself, do commute.

## Rubric Notes

Official answer printed on p. 19: True.
