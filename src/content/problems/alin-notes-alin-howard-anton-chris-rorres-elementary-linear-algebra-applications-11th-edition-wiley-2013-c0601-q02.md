---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.7 (Leontief Economic Models)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex107"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 601 / book p. 587)"
rubric_files: []
references:
  - kind: corollary
    label: "Corollary 10.7.4"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 599
    excerpt: "A consumption matrix is productive if each of its row sums is less than 1."
  - kind: corollary
    label: "Corollary 10.7.5"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 600
    excerpt: "A consumption matrix is productive if each of its column sums is less than 1."
has_diagram: false
---

## Problem

Show that Corollary 10.7.5 follows from Corollary 10.7.4.

[Hint: Use the fact that $(A^T)^{-1} = (A^{-1})^T$ for any invertible matrix $A$.]

## Hint

Apply Corollary 10.7.4 to $C^T$. Its row sums are the column sums of $C$.

## Solution

Let $C$ be a consumption matrix whose column sums are all less than $1$. Then $C^T$ is again a nonnegative square matrix, and the row sums of $C^T$ are the column sums of $C$, which are all less than $1$. By Corollary 10.7.4, $C^T$ is productive, that is, $(I - C^T)^{-1}$ exists and all of its entries are nonnegative.

Because $I - C^T = (I - C)^T$, and $(A^T)^{-1} = (A^{-1})^T$ for any invertible matrix $A$, taking $A = I - C$ gives
$$(I - C^T)^{-1} = \big((I - C)^T\big)^{-1} = \big((I - C)^{-1}\big)^T.$$
Transposing again,
$$(I - C)^{-1} = \left((I - C^T)^{-1}\right)^T.$$
The transpose of a nonnegative matrix is nonnegative. Therefore $(I - C)^{-1}$ exists and is nonnegative, which is exactly the statement that $C$ is productive. This is Corollary 10.7.5.
