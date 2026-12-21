---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q106"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.3 (Linear Independence)"
paper_slug: "alin-anton-11e-es43"
question_number: 106
question_label: "TF(b)"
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

(b) The set of vectors $\{\mathbf{v}, k\mathbf{v}\}$ is linearly dependent for every scalar $k$.

## Hint

Find the nontrivial coefficients.

## Solution

**True.** $k\mathbf{v} - 1(k\mathbf{v}) = \mathbf{0}$? More directly, $k\mathbf{v} - 1 \cdot (k\mathbf{v}) = \mathbf{0}$ is trivial, but also
$$(-k)\mathbf{v} + 1(k\mathbf{v}) = \mathbf{0},$$
which is a nontrivial combination (coefficient of $k\mathbf{v}$ is 1), so the pair is dependent for every $k$. For $k = 0$ the set is $\{\mathbf{v}, \mathbf{0}\}$, also dependent.
