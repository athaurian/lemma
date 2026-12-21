---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q208"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 208
question_label: "16"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q208.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 236)"
rubric_files: []
has_diagram: false
---

## Problem

The matrix
$$P = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 3 & 2 \\ 0 & 1 & 1 \end{bmatrix}$$
is the transition matrix from what basis $B$ to the basis $\{(1,1,1), (1,1,0), (1,0,0)\}$ for $\mathbb{R}^3$?

## Hint

If $P = P_{B \to C}$, then each column of $P$ gives the $C$-coordinates of the corresponding $B$ vector, so $B$ vectors are $C$ times the columns of $P$.

## Solution

Let $C = \{(1,1,1), (1,1,0), (1,0,0)\}$. The columns of $P$ are the coordinate vectors $[\,]_{\mathbf{b}_i}$ of the $B$ vectors relative to $C$, so
$$\mathbf{b}_i = [\mathbf{c}_1|\mathbf{c}_2|\mathbf{c}_3] \cdot (\text{column } i \text{ of } P).$$
This gives
$$\mathbf{b}_1 = (1,1,1), \qquad \mathbf{b}_2 = 3(1,1,0) + 1(1,0,0) = (4,3,0), \qquad \mathbf{b}_3 = 2(1,1,0) + 1(1,0,0) = (3,2,0).$$
Hence $B = \{(1,1,1), (4,3,0), (3,2,0)\}$.
