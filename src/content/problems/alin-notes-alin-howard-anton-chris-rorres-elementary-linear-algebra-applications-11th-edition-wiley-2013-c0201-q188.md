---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q188"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.5 (Dimension)"
paper_slug: "alin-anton-11e-es45"
question_number: 188
question_label: "TF(i)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 229)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(i) If $A$ has size $n \times n$ and $I_n, A, A^2, \ldots, A^{n^2}$ are distinct matrices, then $\{I_n, A, A^2, \ldots, A^{n^2}\}$ is a linearly dependent set.

## Hint

Count the vectors and compare with $\dim M_{nn}$.

## Solution

**True.** The space $M_{nn}$ has dimension $n^2$, but the set contains $n^2 + 1$ matrices. By Theorem 4.5.2(a) it must be linearly dependent.
