---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 339 / book p. 325)"
rubric_files: []
has_diagram: false
---

## Problem

30. If $k$ is a real scalar and $\mathbf{v}$ is a vector in $R^n$, then Theorem 3.2.1 states that $\|k\mathbf{v}\| = |k|\,\|\mathbf{v}\|$. Is this relationship also true if $k$ is a complex scalar and $\mathbf{v}$ is a vector in $C^n$? Justify your answer.

## Hint

Compare the squares: $\|k\mathbf{v}\|^2 = (k\mathbf{v})\cdot(k\mathbf{v})$, and $k$ appears in one factor while $\overline{k}$ appears in the other.

## Solution

Yes. For $\mathbf{v} = (v_1, \ldots, v_n)$ and complex $k$,

$$\|k\mathbf{v}\|^2 = (k\mathbf{v})\cdot(k\mathbf{v}) = \sum_{j=1}^{n} (kv_j)\overline{(kv_j)} = \sum_{j=1}^{n} k\overline{k}\,v_j\overline{v_j} = |k|^2 \sum_{j=1}^{n} |v_j|^2 = |k|^2 \|\mathbf{v}\|^2.$$

Both $\|k\mathbf{v}\|$ and $|k|\,\|\mathbf{v}\|$ are nonnegative, so taking square roots gives $\|k\mathbf{v}\| = |k|\,\|\mathbf{v}\|$ for every complex scalar $k$.
