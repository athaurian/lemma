---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 108
question_label: "TF(d)"
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 212)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(h) determine whether the statement is true or false, and justify your answer.

(d) If the set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ is linearly independent, then $\{k\mathbf{v}_1, k\mathbf{v}_2, k\mathbf{v}_3\}$ is also linearly independent for every nonzero scalar $k$.

## Hint

Multiply a dependence of the scaled set by $1/k$.

## Solution

**True.** If $c_1(k\mathbf{v}_1) + c_2(k\mathbf{v}_2) + c_3(k\mathbf{v}_3) = \mathbf{0}$, then
$$k(c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3) = \mathbf{0}.$$
Since $k \neq 0$, divide by $k$ to get $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$, and independence of the $\mathbf{v}_i$ gives $c_1 = c_2 = c_3 = 0$.
