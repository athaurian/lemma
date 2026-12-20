---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q121"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.1 (Determinants by Cofactor Expansion)"
paper_slug: "alin-anton-11e-es21"
question_number: 0
question_label: "TF(g)"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 126)"
rubric_files: []
has_diagram: false
---

## Problem

(g) The determinant of a lower triangular matrix is the sum of the entries along the main diagonal.

## Hint

Test a diagonal matrix with entries other than $1$.

## Solution

The determinant of a triangular matrix is the product of its diagonal entries, not the sum. For example,
$$\begin{vmatrix} 2 & 0 \\ 0 & 3 \end{vmatrix} = 6,$$
while the sum of the diagonal entries is $2 + 3 = 5$.

The statement is **False**.
