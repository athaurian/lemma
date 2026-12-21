---
id: "alin-slides-12-aaron-and-novrizal-determinan-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Menghitung Determinan (12, Aaron & Novrizal)"
paper_slug: "alin-slides-12-aaron-and-novrizal-determinan"
question_number: 1
question_label: "A"
points: null
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-12-aaron-and-novrizal-determinan-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/12_Aaron and Novrizal Determinan.pptx (slide 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "The task line 'Hitung determinan matriks berikut secara manual & kalkulator' is printed once on slide 2 and governs the worked examples on slides 2-5."
---

## Problem

Hitung determinan matriks berikut secara manual & kalkulator.

$$A = \begin{pmatrix} 1 & 4 \\ -1 & 2 \\ 1 & 8 \end{pmatrix}$$

## Hint

A determinant is defined only for square matrices, so count the rows and columns of $A$ before doing any arithmetic.

## Solution

The determinant is defined only for square matrices: an $n\times n$ matrix has a determinant, but a matrix whose row and column counts differ does not.

Counting the entries of
$$A = \begin{pmatrix} 1 & 4 \\ -1 & 2 \\ 1 & 8 \end{pmatrix}$$
gives three rows and two columns, so $A$ is not square and $\det A$ is undefined. No arithmetic is needed by hand.

The calculator agrees: its matrix input is set to three rows by two columns and it reports "The row and column size need to be the same.", while the solving steps end in "Undefined".
