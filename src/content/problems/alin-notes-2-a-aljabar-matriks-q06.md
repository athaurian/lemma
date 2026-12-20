---
id: "alin-notes-2-a-aljabar-matriks-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 2.a Aljabar Matriks"
paper_slug: "alin-notes-2-a-aljabar-matriks"
question_number: 6
question_label: "Bukti: A + B = B + A"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/2.a Aljabar Matriks.pdf (p. 30)"
rubric_files: []
has_diagram: false
---

## Problem

Bukti: $A + B = B + A$

## Hint

Compare the two matrices entry by entry and use commutativity of addition of real numbers.

## Solution

Let $A$ and $B$ both be $m \times n$. For every row index $i$ and column index $j$,

$$(A + B)_{ij} = a_{ij} + b_{ij} = b_{ij} + a_{ij} = (B + A)_{ij},$$

where the middle equality is commutativity of real-number addition. Two matrices of the same order are equal exactly when all corresponding entries are equal, so $A + B = B + A$.
