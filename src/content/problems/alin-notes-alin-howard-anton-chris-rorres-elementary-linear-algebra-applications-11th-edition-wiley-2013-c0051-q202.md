---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that every square matrix $A$ can be expressed as the sum of a symmetric matrix and a skew-symmetric matrix. [Hint: Note the identity $A=\frac12(A+A^T)+\frac12(A-A^T)$.]

## Hint

Check that the first summand is symmetric and the second is skew-symmetric.

## Solution

Write
$$A=\tfrac12(A+A^T)+\tfrac12(A-A^T).$$
Let $S=\tfrac12(A+A^T)$ and $K=\tfrac12(A-A^T)$. Then
$$S^T=\tfrac12(A^T+A)=S,\qquad K^T=\tfrac12(A^T-A)=-K,$$
so $S$ is symmetric and $K$ is skew-symmetric. Hence every square matrix is such a sum.
