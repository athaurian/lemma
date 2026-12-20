---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q194.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Find all $3\times3$ diagonal matrices $A$ that satisfy
$$A^2-3A-4I=0.$$

## Hint

For $A=\operatorname{diag}(d_1,d_2,d_3)$ the equation is $d_i^2-3d_i-4=0$ for each $i$.

## Solution

Each diagonal entry satisfies $d^2-3d-4=(d-4)(d+1)=0$, so $d\in\{4,-1\}$. Hence the solutions are all matrices
$$A=\operatorname{diag}(d_1,d_2,d_3),\quad d_i\in\{4,-1\},$$
eight matrices in all (for example $\operatorname{diag}(4,4,4)$, $\operatorname{diag}(4,4,-1)$, $\ldots$, $\operatorname{diag}(-1,-1,-1)$).
