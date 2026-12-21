---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q218"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 218
question_label: "TF(e)"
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
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(f) determine whether the statement is true or false, and justify your answer.

(e) If each vector in $B_2$ is a scalar multiple of some vector in $B_1$, then $P_{B_1 \to B_2}$ is a diagonal matrix.

## Hint

The scalar multiples need not match the vectors in the same order.

## Solution

**False.** The assignment of multiples need not respect the indexing. For example, in $\mathbb{R}^2$ let $B_1 = \{\mathbf{e}_1, \mathbf{e}_2\}$ and $B_2 = \{\mathbf{e}_2, \mathbf{e}_1\}$. Each vector of $B_2$ is a multiple of a vector of $B_1$, but
$$P_{B_1 \to B_2} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$
which is not diagonal.
