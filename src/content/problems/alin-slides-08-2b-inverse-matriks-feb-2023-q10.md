---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 10
question_label: "Latihan"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 48)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Latihan.

Ada berapa metode penyelesaian spl yang Anda kuasai dengan baik? Sebutkan kelebihan dan kekurangan masing-masing.

Diberikan spl $Ax = b$, $A$ matriks persegi. Apakah selalu dapat diselesaikan dengan menggunakan inverse matriks koefisien?

## Hint

Count the methods you can actually carry out by hand and compare their cost and failure modes. For the second part, ask what the formula $x = A^{-1}b$ requires of $A$ before it can be used at all.

## Solution

Common methods and their trade-offs:

- **Eliminasi Gauss (forward elimination plus back substitution).** Works for any size of system, also detects inconsistency. It requires arithmetic care and gives no closed formula.
- **Eliminasi Gauss-Jordan.** Produces the reduced form directly, which is convenient for reading free variables. It does more work than plain elimination.
- **Matriks inverse, $x = A^{-1}b$.** Short when $A^{-1}$ is already known, but computing $A^{-1}$ costs as much as solving the system and it only applies when $A$ is invertible.
- **Aturan Cramer.** Gives each unknown as a ratio of determinants, which is elegant for small $n$ but grows factorially in cost.
- **Substitusi and eliminasi.** Elementary and reliable for small systems, less systematic for large ones.
- **Metode grafik.** Only practical for two unknowns, but it displays the geometry clearly.

The answer to the second part is no. The formula $x = A^{-1}b$ can be used only when $A$ is invertible. For a square $A$ that is singular, the system has either no solution or infinitely many solutions, and those cases must be handled with row reduction instead.
