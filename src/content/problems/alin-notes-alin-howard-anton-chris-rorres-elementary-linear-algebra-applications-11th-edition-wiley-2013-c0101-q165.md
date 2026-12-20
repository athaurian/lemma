---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q165"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-11e-es22"
question_number: 0
question_label: "TF(d)"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 132)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

If $A$ is an $n \times n$ matrix and $B$ is obtained from $A$ by multiplying each row of $A$ by its row number, then $\det(B) = \frac{n(n+1)}{2}\det(A)$.

## Hint

Recall the effect of the relevant row or column operation on a determinant, or whether the condition forces the rows to be dependent.

## Solution

Multiplying row $i$ by $i$ multiplies the determinant by $i$. Doing this for every row gives
$$\det(B) = (1)(2)\cdots(n)\det(A) = n!\,\det(A),$$
not $\frac{n(n+1)}{2}\det(A)$.
