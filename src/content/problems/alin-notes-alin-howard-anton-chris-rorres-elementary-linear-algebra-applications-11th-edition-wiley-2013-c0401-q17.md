---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex65"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 407 / book p. 393)"
rubric_files: []
references:
  - kind: section
    label: "Equation (11), Section 6.5"
    id: null
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 405
    excerpt: "$M = \\begin{bmatrix} 1 & x_1 & x_1^2 & \\cdots & x_1^m \\\\ 1 & x_2 & x_2^2 & \\cdots & x_2^m \\\\ \\vdots & \\vdots & \\vdots & & \\vdots \\\\ 1 & x_n & x_n^2 & \\cdots & x_n^m \\end{bmatrix}$"
has_diagram: false
---

## Problem

9. Let $M$ be the matrix in Equation (11). Using Exercise 8, show that a sufficient condition for the matrix $M^TM$ to be invertible is that $n > m$ and that at least $m+1$ of the numbers $x_1, x_2, \dots, x_n$ are distinct.

## Hint

Combine Exercise 8 with Theorem 6.4.3.

## Solution

By Exercise 8, the condition on $n$ and the distinct $x_i$ makes the $n \times (m+1)$ matrix $M$ have linearly independent columns. For a matrix with linearly independent columns, $M^TM$ is invertible by Theorem 6.4.3. Hence the condition is sufficient for invertibility.
