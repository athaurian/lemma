---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es94"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 534 / book p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Prove part ($d$) of Theorem 9.4.1 by using part (a) of the theorem and the fact that $A$ and $A^TA$ have $n$ columns.

## Hint

Use $\operatorname{rank} = n - \operatorname{nullity}$ for both matrices.

## Solution

Let $A$ be $m \times n$. Both $A$ and $A^TA$ have $n$ columns, so by the rank-nullity theorem,
$$\operatorname{rank}(A) = n - \operatorname{nullity}(A), \qquad \operatorname{rank}(A^TA) = n - \operatorname{nullity}(A^TA).$$
Part (a) says that $A$ and $A^TA$ have the same null space, hence the same nullity. Therefore
$$\operatorname{rank}(A^TA) = n - \operatorname{nullity}(A^TA) = n - \operatorname{nullity}(A) = \operatorname{rank}(A).$$
