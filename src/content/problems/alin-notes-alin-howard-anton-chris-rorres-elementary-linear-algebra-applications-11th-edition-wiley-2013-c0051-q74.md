---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

If $A$ is a square matrix and $n$ is a positive integer, is it true that $(A^n)^T=(A^T)^n$? Justify your answer.

## Hint

Use $(XY)^T=Y^TX^T$ repeatedly.

## Solution

Yes. By induction on $n$: for $n=1$ it is trivial. If $(A^n)^T=(A^T)^n$, then
$$(A^{n+1})^T=(A^nA)^T=A^T(A^n)^T=A^T(A^T)^n=(A^T)^{n+1}.$$
Hence $(A^n)^T=(A^T)^n$ for every positive integer $n$.
