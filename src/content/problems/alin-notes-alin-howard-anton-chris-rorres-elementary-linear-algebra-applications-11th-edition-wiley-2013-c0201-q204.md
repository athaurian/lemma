---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 204
question_label: "12"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q204.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

If $B_1$, $B_2$, and $B_3$ are bases for $\mathbb{R}^2$, and if
$$P_{B_1 \to B_2} = \begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix} \quad \text{and} \quad P_{B_2 \to B_3} = \begin{bmatrix} 7 & 2 \\ 4 & -1 \end{bmatrix},$$
then $P_{B_3 \to B_1} = \underline{\hspace{2cm}}$.

## Hint

Compose the transitions: $P_{B_1 \to B_3} = P_{B_2 \to B_3}P_{B_1 \to B_2}$, then invert.

## Solution

First
$$P_{B_1 \to B_3} = P_{B_2 \to B_3}P_{B_1 \to B_2} = \begin{bmatrix} 7 & 2 \\ 4 & -1 \end{bmatrix}\begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix} = \begin{bmatrix} 31 & 11 \\ 7 & 2 \end{bmatrix}.$$
Then
$$P_{B_3 \to B_1} = \big(P_{B_1 \to B_3}\big)^{-1} = \begin{bmatrix} -2/15 & 11/15 \\ 7/15 & -31/15 \end{bmatrix}.$$
