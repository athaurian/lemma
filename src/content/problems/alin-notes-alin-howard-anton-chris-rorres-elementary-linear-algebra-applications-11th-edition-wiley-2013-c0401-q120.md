---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 431 / book p. 417)"
rubric_files: []
has_diagram: false
---

## Problem

30. Is the converse of Theorem 7.2.2(b) true? Justify your answer.

Theorem 7.2.2(b): If $A$ is a symmetric matrix with real entries, then eigenvectors from different eigenspaces are orthogonal.

## Hint

Look for a non-symmetric matrix with only one eigenvalue, so the hypothesis about distinct eigenspaces is vacuous.

## Solution

No. Consider $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$. It has the single eigenvalue $\lambda = 1$, so there are no eigenvectors from distinct eigenspaces and the condition "eigenvectors from different eigenspaces are orthogonal" holds vacuously. But $A$ is not symmetric.
