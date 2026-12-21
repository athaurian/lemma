---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 10
question_label: "T2"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q49.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 593 / book p. 579)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Consider a game between two players where each player can make up to $n$ different moves ($n > 1$). If both players make the same move, then player C pays player R \$$(n-1)$. However, if both players make different moves, then player R pays player C \$1. Assume that both players have the same strategy, that is, $p_n = [\rho_i]_{1 \times n}$ and $q_n = [\rho_i]_{n \times 1}$, where $\rho_1 + \rho_2 + \rho_3 + \cdots + \rho_n = 1$. Use a computer to show that
$$E(p_2, q_2) = \tfrac12(\rho_1-\rho_1)^2 + \tfrac12(\rho_1-\rho_2)^2 + \tfrac12(\rho_2-\rho_1)^2 + \tfrac12(\rho_2-\rho_2)^2$$
$$E(p_3, q_3) = \tfrac12(\rho_1-\rho_1)^2 + \tfrac12(\rho_1-\rho_2)^2 + \tfrac12(\rho_1-\rho_3)^2 + \tfrac12(\rho_2-\rho_1)^2 + \tfrac12(\rho_2-\rho_2)^2 + \tfrac12(\rho_2-\rho_3)^2 + \tfrac12(\rho_3-\rho_1)^2 + \tfrac12(\rho_3-\rho_2)^2 + \tfrac12(\rho_3-\rho_3)^2$$
$$E(p_4, q_4) = \tfrac12(\rho_1-\rho_1)^2 + \tfrac12(\rho_1-\rho_2)^2 + \tfrac12(\rho_1-\rho_3)^2 + \tfrac12(\rho_1-\rho_4)^2 + \tfrac12(\rho_2-\rho_1)^2 + \tfrac12(\rho_2-\rho_2)^2 + \tfrac12(\rho_2-\rho_3)^2 + \tfrac12(\rho_2-\rho_4)^2 + \tfrac12(\rho_3-\rho_1)^2 + \tfrac12(\rho_3-\rho_2)^2 + \tfrac12(\rho_3-\rho_3)^2 + \tfrac12(\rho_3-\rho_4)^2 + \tfrac12(\rho_4-\rho_1)^2 + \tfrac12(\rho_4-\rho_2)^2 + \tfrac12(\rho_4-\rho_3)^2 + \tfrac12(\rho_4-\rho_4)^2$$
Using these results as a guide, prove in general that the expected payoff to player R is
$$E(p_n, q_n) = \frac12\sum_{i=1}^{n}\sum_{j=1}^{n}(\rho_i-\rho_j)^2 \ge 0$$
which shows that in the long run, player R will not lose in this game.

## Hint

The payoff matrix is $A = nI - U$, where $U$ is the all-ones matrix and $I$ the identity. Then $E = \rho^T A\rho = n\sum\rho_i^2 - (\sum\rho_i)^2$, which is exactly the double sum of squared differences.

## Solution

The payoff is $n-1$ when $i = j$ and $-1$ when $i \ne j$, so the payoff matrix is
$$A = nI - U,$$
where $U$ is the $n \times n$ matrix of ones and $I$ the identity. Then
$$E(p_n,q_n) = \rho^T(nI - U)\rho = n\sum_{i=1}^{n}\rho_i^2 - \left(\sum_{i=1}^{n}\rho_i\right)^2 = n\sum_{i=1}^{n}\rho_i^2 - 1.$$
On the other hand,
$$\sum_{i=1}^{n}\sum_{j=1}^{n}(\rho_i-\rho_j)^2 = \sum_{i,j}(\rho_i^2 - 2\rho_i\rho_j + \rho_j^2) = 2n\sum_i \rho_i^2 - 2\left(\sum_i \rho_i\right)^2 = 2\left(n\sum_i\rho_i^2 - 1\right),$$
so
$$E(p_n,q_n) = \frac12\sum_{i=1}^{n}\sum_{j=1}^{n}(\rho_i-\rho_j)^2 \ge 0.$$
For $n = 2, 3, 4$ this double sum is exactly the three displayed expansions, as a direct expansion (or a computer check for random probability vectors) confirms. Since the sum of squares is nonnegative, player R's expected payoff is never negative.
