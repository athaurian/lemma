---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q207"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 207
question_label: "15"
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

Consider the matrix
$$P = \begin{bmatrix} 1 & 1 & 0 \\ 1 & 0 & 2 \\ 0 & 2 & 1 \end{bmatrix}$$

(a) $P$ is the transition matrix from what basis $B$ to the standard basis $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ for $\mathbb{R}^3$?

(b) $P$ is the transition matrix from the standard basis $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ to what basis $B$ for $\mathbb{R}^3$?

## Hint

Use the definition: the columns of $P_{B \to S}$ are the $B$ vectors, while $P_{S \to B} = P_{B \to S}^{-1}$.

## Solution

(a) If $P = P_{B \to S}$, its columns are the coordinate vectors of the $B$ vectors relative to $S$, so
$$B = \{(1,1,0), (1,0,2), (0,2,1)\}.$$

(b) If $P = P_{S \to B}$, then $P_{B \to S} = P^{-1}$, so the vectors of $B$ are the columns of
$$P^{-1} = \begin{bmatrix} 4/5 & 1/5 & -2/5 \\ 1/5 & -1/5 & 2/5 \\ -2/5 & 2/5 & 1/5 \end{bmatrix},$$
that is, $B = \{(4/5, 1/5, -2/5), (1/5, -1/5, 2/5), (-2/5, 2/5, 1/5)\}$.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 15. (a) $B = \{(1,1,0), (1,0,2), (0,2,1)\}$
