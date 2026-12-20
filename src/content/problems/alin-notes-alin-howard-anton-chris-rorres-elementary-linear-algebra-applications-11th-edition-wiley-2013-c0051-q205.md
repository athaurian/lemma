---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 47
question_label: "47"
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

Prove: If $A^TA=A$, then $A$ is symmetric and $A=A^2$.

## Hint

Note that $A^TA$ is always symmetric.

## Solution

Since $A=A^TA$ and $A^TA$ is symmetric for every matrix $A$,
$$A^T=(A^TA)^T=A^T(A^T)^T=A^TA=A.$$
Thus $A$ is symmetric. Then $A^TA=A\\,A=A^2$, and since $A^TA=A$ by hypothesis, $A=A^2$.
