---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q217"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 217
question_label: "TF(d)"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(d) If $P_{B_1 \to B_2}$ is a diagonal matrix, then each vector in $B_2$ is a scalar multiple of some vector in $B_1$.

## Hint

Read the columns of $P_{B_1 \to B_2}$: they are the $B_1$ vectors expressed in $B_2$ coordinates.

## Solution

**True.** The columns of $P_{B_1 \to B_2}$ are $[\mathbf{u}_i]_{B_2}$ for the vectors $\mathbf{u}_i$ of $B_1$. If the matrix is diagonal (and invertible, with nonzero diagonal entries), then $[\mathbf{u}_i]_{B_2} = c_i\mathbf{e}_i$, that is, $\mathbf{u}_i = c_i\mathbf{v}_i$ for the vector $\mathbf{v}_i$ of $B_2$. Hence each $\mathbf{v}_i$ is a scalar multiple of a vector of $B_1$.
