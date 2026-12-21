---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

1. Suppose that a game has a payoff matrix
$$A = \begin{bmatrix} -4 & 6 & -4 & 1 \\ 5 & -7 & 3 & 8 \\ -8 & 0 & 6 & -2 \end{bmatrix}.$$

(a) If players R and C use strategies
$$p = \begin{bmatrix} 1/2 & 0 & 1/2 \end{bmatrix} \quad\text{and}\quad q = \begin{bmatrix} 1/4 \\ 1/4 \\ 1/4 \\ 1/4 \end{bmatrix}$$
respectively, what is the expected payoff of the game?

(b) If player C keeps his strategy fixed as in part (a), what strategy should player R choose to maximize his expected payoff?

(c) If player R keeps her strategy fixed as in part (a), what strategy should player C choose to minimize the expected payoff to player R?

## Hint

The expected payoff is $E(p,q) = pAq$. If one player's strategy is fixed, the other player optimizes a linear function over the probability simplex, so an extreme (pure) strategy suffices.

## Solution

(a) With $p = (1/2, 0, 1/2)$ and $q = (1/4, 1/4, 1/4, 1/4)$,
$$pA = \begin{bmatrix} -6 & 3 & 1 & -1/2 \end{bmatrix}, \qquad E(p,q) = pAq = \frac{-6 + 3 + 1 - 1/2}{4} = -\frac{5}{8} = -.625.$$

(b) For fixed $q$ the expected payoff of a pure strategy $i$ is the average of row $i$:
$$Aq = \begin{bmatrix} -1/4 \\ 9/4 \\ -1 \end{bmatrix}.$$
The largest entry is $9/4$ in row 2, so player R should use the pure strategy $p = \begin{bmatrix} 0 & 1 & 0 \end{bmatrix}$.

(c) For fixed $p$,
$$pA = \begin{bmatrix} -6 & 3 & 1 & -1/2 \end{bmatrix},$$
and player C wants to minimize this, so she should use the pure strategy $q = \begin{bmatrix} 1 & 0 & 0 & 0 \end{bmatrix}^T$, giving payoff $-6$.
