---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 9 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch9sup"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "matrix-algebra"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 539 / book p. 525)"
rubric_files: []
has_diagram: false
---

## Problem

Do orthogonally similar matrices have the same singular values? Justify your answer.

## Hint

If $B = Q^TAQ$ with $Q$ orthogonal, compare $B^TB$ with $A^TA$.

## Solution

Yes. Suppose $B = Q^TAQ$ with $Q$ orthogonal, that is $Q^T = Q^{-1}$. Then
\[B^TB = (Q^TAQ)^T(Q^TAQ) = Q^TA^TQ\,Q^TAQ = Q^T(A^TA)Q.\]
So $B^TB$ is similar to $A^TA$, and similar matrices have the same eigenvalues. The singular values are the square roots of these eigenvalues, so $A$ and $B$ have the same singular values.
