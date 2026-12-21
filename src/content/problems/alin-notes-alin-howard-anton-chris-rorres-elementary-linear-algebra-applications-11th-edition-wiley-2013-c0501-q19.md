---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $A$ be an $n \times n$ matrix, $B$ a nonzero $n \times 1$ matrix, and $\mathbf{x}$ a vector in $R^n$ expressed in matrix notation. Is $T(\mathbf{x}) = A\mathbf{x} + B$ a linear operator on $R^n$? Justify your answer.

## Hint

Check the zero vector first.

## Solution

No, not unless $B = \mathbf{0}$. A linear operator must satisfy $T(\mathbf{0}) = \mathbf{0}$, but here
$$T(\mathbf{0}) = A\mathbf{0} + B = B \neq \mathbf{0}.$$
Equivalently, $T(\mathbf{x} + \mathbf{y}) = A(\mathbf{x} + \mathbf{y}) + B = T(\mathbf{x}) + T(\mathbf{y}) - B$, which differs from $T(\mathbf{x}) + T(\mathbf{y})$ when $B \neq \mathbf{0}$. The map $T$ is an affine transformation, not a linear one.
