---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q219"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 219
question_label: "TF(f)"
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

(f) If $A$ is a square matrix, then $A = P_{B_1 \to B_2}$ for some bases $B_1$ and $B_2$ for $\mathbb{R}^n$.

## Hint

Transition matrices form a special class of matrices.

## Solution

**False.** Every transition matrix is invertible (Theorem 4.6.1), so a singular square matrix such as $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ cannot be a transition matrix.
