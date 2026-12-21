---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q48"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q48.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Consider a game between two players where each player can make up to $n$ different moves ($n > 1$). If the $i$th move of player R and the $j$th move of player C are such that $i + j$ is even, then C pays R \$1. If $i + j$ is odd, then R pays C \$1. Assume that both players have the same strategy, that is, $p_n = [\rho_i]_{1 \times n}$ and $q_n = [\rho_i]_{n \times 1}$, where $\rho_1 + \rho_2 + \rho_3 + \cdots + \rho_n = 1$. Use a computer to show that
$$E(p_2, q_2) = (\rho_1 - \rho_2)^2$$
$$E(p_3, q_3) = (\rho_1 - \rho_2 + \rho_3)^2$$
$$E(p_4, q_4) = (\rho_1 - \rho_2 + \rho_3 - \rho_4)^2$$
$$E(p_5, q_5) = (\rho_1 - \rho_2 + \rho_3 - \rho_4 + \rho_5)^2$$
Using these results as a guide, prove in general that the expected payoff to player R is
$$E(p_n, q_n) = \left(\sum_{j=1}^{n}(-1)^{j+1}\rho_j\right)^2 \ge 0$$
which shows that in the long run, player R will not lose in this game.

## Hint

The payoff matrix has $a_{ij} = (-1)^{i+j}$, which factors as $(-1)^{i+1}(-1)^{j+1}$, so $pAq$ is the square of $\sum_j (-1)^{j+1}\rho_j$.

## Solution

With $p = q = \rho$, the expected payoff is $E = \rho^T A \rho$ where $A = [a_{ij}]$ and
$$a_{ij} = \begin{cases} 1, & i + j \text{ even}, \\ -1, & i + j \text{ odd}, \end{cases} = (-1)^{i+j} = (-1)^{i+1}(-1)^{j+1}.$$
Hence
$$E(p_n,q_n) = \sum_{i=1}^{n}\sum_{j=1}^{n}\rho_i\rho_j(-1)^{i+1}(-1)^{j+1} = \left(\sum_{j=1}^{n}(-1)^{j+1}\rho_j\right)\left(\sum_{i=1}^{n}(-1)^{i+1}\rho_i\right) = \left(\sum_{j=1}^{n}(-1)^{j+1}\rho_j\right)^2 \ge 0.$$
For $n = 2$ this is $(\rho_1 - \rho_2)^2$, for $n = 3$ it is $(\rho_1 - \rho_2 + \rho_3)^2$, and so on, which are exactly the four identities listed. A direct check of the four identities for arbitrary $\rho_i$ (or numerically for random probability vectors) confirms them. Since the square is nonnegative, player R's expected payoff is never negative, so in the long run R does not lose.
