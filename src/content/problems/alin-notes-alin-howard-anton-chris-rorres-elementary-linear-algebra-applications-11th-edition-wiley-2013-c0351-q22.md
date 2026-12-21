---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $P$ is a stochastic matrix whose entries are all greater than or equal to $\rho$, then the entries of $P^2$ are greater than or equal to $\rho$.

## Hint

Write $(P^2)_{ij} = \sum_k p_{ik}p_{kj}$, bound $p_{ik}$ below by $\rho$, and use that column $j$ of $P$ sums to $1$.

## Solution

Let $P$ be stochastic with $p_{ij} \ge \rho$ for all $i, j$. Then for every $i, j$,
$$(P^2)_{ij} = \sum_{k=1}^{n} p_{ik}p_{kj} \ge \sum_{k=1}^{n} \rho\, p_{kj} = \rho \sum_{k=1}^{n} p_{kj} = \rho \cdot 1 = \rho,$$
where the inequality holds because $p_{ik} \ge \rho$ and $p_{kj} \ge 0$, and the final sum equals $1$ because column $j$ of the stochastic matrix $P$ sums to $1$. Hence every entry of $P^2$ is at least $\rho$.
