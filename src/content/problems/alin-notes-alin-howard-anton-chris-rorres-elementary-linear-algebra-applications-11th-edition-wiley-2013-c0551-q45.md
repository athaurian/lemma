---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 6
question_label: "6"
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

6. Verify Equations (6), (7), and (8).

## Hint

Write $p^*$ and $q^*$ as the pure strategies that always choose the saddle point row $r$ and column $s$, then use that $a_{rs}$ is the minimum of its row and the maximum of its column.

## Solution

Let $a_{rs}$ be a saddle point, so $a_{rs} \le a_{rj}$ for every $j$ and $a_{rs} \ge a_{is}$ for every $i$. Let $p^* = e_r^T$ and $q^* = e_s$, the pure strategies.

Equation (6): $E(p^*, q^*) = e_r^T A e_s = a_{rs}$.

Equation (7): for any strategy $q$,
$$E(p^*, q) = e_r^TAq = \sum_j a_{rj}q_j \ge \sum_j a_{rs}q_j = a_{rs},$$
because $a_{rj} \ge a_{rs}$ and the $q_j$ are nonnegative with sum 1.

Equation (8): for any strategy $p$,
$$E(p, q^*) = pAe_s = \sum_i p_i a_{is} \le \sum_i p_i a_{rs} = a_{rs},$$
because $a_{is} \le a_{rs}$.

Together these give $E(p^*, q) \ge E(p^*, q^*) \ge E(p, q^*)$ for all $p$ and $q$, so the pure strategies at a saddle point are optimal.
