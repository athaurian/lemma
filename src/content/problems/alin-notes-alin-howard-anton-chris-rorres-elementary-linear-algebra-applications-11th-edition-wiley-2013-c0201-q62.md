---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.2 (Subspaces)"
paper_slug: "alin-anton-11e-es42"
question_number: 62
question_label: "TF(d)"
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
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
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 202)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(k) determine whether the statement is true or false, and justify your answer.

(d) The kernel of a matrix transformation $T_A: \mathbb{R}^n \to \mathbb{R}^m$ is a subspace of $\mathbb{R}^m$.

## Hint

Where does $T_A$ send vectors, and where does the kernel live?

## Solution

**False.** The kernel consists of the vectors $\mathbf{x} \in \mathbb{R}^n$ with $A\mathbf{x} = \mathbf{0}$, so it is a subspace of the domain $\mathbb{R}^n$, not of the codomain $\mathbb{R}^m$ (Theorem 4.2.5).
