---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

2. Construct a simple example to show that optimal strategies are not necessarily unique. For example, find a payoff matrix with several equal saddle points.

## Hint

If a payoff matrix has two saddle points with the same value, the corresponding pure strategies are both optimal.

## Solution

Take
$$A = \begin{bmatrix} 2 & 1 \\ 2 & 1 \end{bmatrix}.$$
The smallest entry of row 1 is $1$ (in column 2) and the largest entry of column 2 is $1$, so $a_{12}$ is a saddle point. The same holds for $a_{22}$: it is the smallest entry of row 2 and the largest of column 2. The two saddle points have the same value $1$, and the pure strategies
$$p = (1, 0), \quad q = (0, 1) \qquad\text{and}\qquad p = (0, 1), \quad q = (0, 1)$$
are both optimal, so optimal strategies are not unique. (In fact, when $q = (0,1)$ every strategy $p$ gives payoff $1$, because both rows have a $1$ in column 2.)
