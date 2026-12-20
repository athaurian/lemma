---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q92"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q92.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 125)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 12"
    id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q84"
has_diagram: false
---

## Problem

Evaluate the determinant in Exercise 12 by a cofactor expansion along

(a) the first row.

(b) the first column.

(c) the second row.

(d) the second column.

(e) the third row.

(f) the third column.

## Hint

Use $A = \begin{bmatrix} -1 & 1 & 2 \\ 3 & 0 & -5 \\ 1 & 7 & 2 \end{bmatrix}$ from Exercise 12 and $C_{ij} = (-1)^{i+j} M_{ij}$. Every expansion must give the same number.

## Solution

For $A = \begin{bmatrix} -1 & 1 & 2 \\ 3 & 0 & -5 \\ 1 & 7 & 2 \end{bmatrix}$ the cofactors are

$$C_{11} = 35, \quad C_{12} = -11, \quad C_{13} = 21, \quad C_{21} = 12, \quad C_{22} = -4, \quad C_{23} = 8, \quad C_{31} = -5, \quad C_{32} = 1, \quad C_{33} = -3.$$

(a) First row: $(-1)(35) + 1(-11) + 2(21) = -35 - 11 + 42 = -4$.

(b) First column: $(-1)(35) + 3(12) + 1(-5) = -35 + 36 - 5 = -4$.

(c) Second row: $3(12) + 0(-4) + (-5)(8) = 36 - 40 = -4$.

(d) Second column: $1(-11) + 0(-4) + 7(1) = -4$.

(e) Third row: $1(-5) + 7(1) + 2(-3) = -5 + 7 - 6 = -4$.

(f) Third column: $2(21) + (-5)(8) + 2(-3) = 42 - 40 - 6 = -4$.
