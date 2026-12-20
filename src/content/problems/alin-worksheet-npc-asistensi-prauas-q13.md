---
id: "alin-worksheet-npc-asistensi-prauas-q13"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 13
question_label: "Slide 23"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Diberikan SPL tidak konsisten $Ax=b$ dan kolom-kolom $A$ bebas linear, solusi penyelesaian kuadrat terkecil dapat diperoleh dengan menghitung $x = (A^TA)^{-1}(A^Tb)$

## Hint

The least squares solution solves the normal equations $A^TAx = A^Tb$. When is $A^TA$ invertible?

## Solution

**Answer: True.** A least squares solution minimizes $\|Ax - b\|$, and every minimizer solves the normal equations

$$A^TAx = A^Tb.$$

If the columns of $A$ are linearly independent, then $A^TA$ is invertible. Indeed, $A^TAx = 0$ implies $x^TA^TAx = \|Ax\|^2 = 0$, so $Ax = 0$, and independence gives $x = 0$. Hence the normal equations have the unique solution

$$x = (A^TA)^{-1}A^Tb.$$

The inconsistency of $Ax = b$ does not matter: the normal equations are always consistent, and here they have exactly one solution.

## Rubric Notes

Official answer printed on p. 23: True.
