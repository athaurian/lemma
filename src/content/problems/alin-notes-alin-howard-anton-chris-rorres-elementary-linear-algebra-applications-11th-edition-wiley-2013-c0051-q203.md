---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q203"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 45
question_label: "45"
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

Prove the following facts about skew-symmetric matrices.

(a) If $A$ is an invertible skew-symmetric matrix, then $A^{-1}$ is skew-symmetric.

(b) If $A$ and $B$ are skew-symmetric matrices, then so are $A^T$, $A+B$, $A-B$, and $kA$ for any scalar $k$.

## Hint

Use $(XY)^T=Y^TX^T$ and $(A^{-1})^T=(A^T)^{-1}$.

## Solution

(a) If $A^T=-A$, then
$$(A^{-1})^T=(A^T)^{-1}=(-A)^{-1}=-A^{-1},$$
so $A^{-1}$ is skew-symmetric.

(b) $(A^T)^T=A=-A^T$, and $(A+B)^T=A^T+B^T=-A-B=-(A+B)$, $(A-B)^T=A^T-B^T=-A+B=-(A-B)$, $(kA)^T=kA^T=-kA$. Hence each matrix is skew-symmetric.
