---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q81"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 81
question_label: "Supp. #14"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

14. Let $R$ be the relation on the set of all mathematicians that contains the ordered pair $(a, b)$ if and only if $a$ and $b$ have written a published mathematical paper together.

a) Describe the relation $R^2$.

b) Describe the relation $R^{*}$.

c) The **Erdős number** of a mathematician is 1 if this mathematician wrote a paper with the prolific Hungarian mathematician Paul Erdős, it is 2 if this mathematician did not write a joint paper with Erdős but wrote a joint paper with someone who wrote a joint paper with Erdős, and so on (except that the Erdős number of Erdős himself is 0). Give a definition of the Erdős number in terms of paths in $R$.

## Hint

$R^2$ collects pairs joined by two collaboration steps, and $R^{*}$ collects pairs joined by any number of steps. The Erdős number is then a shortest-path length.

## Solution

a) $(a, b) \in R^2$ if and only if there is a mathematician $c$ such that $a$ and $c$ coauthored a paper and $c$ and $b$ coauthored a paper. In words, $a$ and $b$ have a coauthor in common.

b) $(a, b) \in R^{*}$ if and only if there is a finite chain $a = m_0, m_1, \ldots, m_k = b$ with each consecutive pair coauthors, that is, $a$ and $b$ lie in the same connected component of the collaboration graph (with $a = b$ allowed).

c) The Erdős number of a mathematician $m$ is the length of the shortest path from $m$ to Erdős in the graph of $R$, with the Erdős number of Erdős himself defined as 0.
