---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

Let $E$ be a fixed $2 \times 2$ elementary matrix. Does the formula $T(A) = EA$ define a one-to-one linear operator on $M_{22}$? Explain your reasoning.

## Hint

Every elementary matrix is invertible. Suppose $EA = 0$ and multiply on the left by $E^{-1}$.

## Solution

Yes. The map $T(A) = EA$ is linear, and $E$ is an elementary matrix, hence invertible. If $T(A) = EA = 0$, then $A = E^{-1}(EA) = E^{-1}0 = 0$. Thus $\ker(T) = \{0\}$ and $T$ is one-to-one. In fact $T$ is also onto, with inverse $T^{-1}(B) = E^{-1}B$.
