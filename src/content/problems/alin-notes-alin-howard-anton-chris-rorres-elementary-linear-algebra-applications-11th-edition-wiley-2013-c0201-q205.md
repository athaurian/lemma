---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q205"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 205
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A25, Answers to Exercises)"
has_diagram: false
---

## Problem

If $P$ is the transition matrix from a basis $B'$ to a basis $B$, and $Q$ is the transition matrix from $B$ to a basis $C$, what is the transition matrix from $B'$ to $C$? What is the transition matrix from $C$ to $B'$?

## Hint

Apply the transitions in order: first $P$, then $Q$.

## Solution

For a vector $\mathbf{v}$,
$$[\mathbf{v}]_B = P[\mathbf{v}]_{B'} \quad \text{and} \quad [\mathbf{v}]_C = Q[\mathbf{v}]_B,$$
so
$$[\mathbf{v}]_C = QP[\mathbf{v}]_{B'}.$$
Hence the transition matrix from $B'$ to $C$ is $QP$. The transition matrix from $C$ to $B'$ is its inverse:
$$(QP)^{-1} = P^{-1}Q^{-1}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 13. $P^{-1}Q^{-1}$
