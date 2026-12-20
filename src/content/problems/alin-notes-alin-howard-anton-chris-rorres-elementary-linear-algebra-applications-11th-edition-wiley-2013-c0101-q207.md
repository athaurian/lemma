---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-anton-11e-es23"
question_number: 0
question_label: "TF(a)"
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
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 142)"
rubric_files: []
has_diagram: false
---
## Problem

TF. In parts (a)–(l) determine whether the statement is true or false, and justify your answer.

If $A$ is a $3 \times 3$ matrix, then $\det(2A) = 2\det(A)$.

## Hint

Recall how a scalar factor behaves under an $n \times n$ determinant, and test the claim with the identity matrix.

## Solution

For an $n \times n$ matrix, $\det(kA) = k^{n}\det(A)$, because $kA$ multiplies each of the $n$ rows by $k$. With $n = 3$ this gives $\det(2A) = 2^{3}\det(A) = 8\det(A)$, not $2\det(A)$.

For a concrete counterexample, take $A = I_3$. Then $\det(2I_3) = 8$ while $2\det(I_3) = 2$. The statement is false.
