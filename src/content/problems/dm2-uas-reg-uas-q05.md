---
id: "dm2-uas-reg-uas-q05"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uas"
assessment_title: "UAS Matematika Diskret 2 (2022/2023)"
paper_slug: "dm2-uas-2022"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "$Q_4$ memiliki sirkuit hamilton"
  - key: "b"
    text: '$\lambda(Q_n) = 2^{n-1}$'
  - key: "c"
    text: "Panjang dari lintasan sederhana terpendek antara sembarang pasangan vertex di $Q_n$ tidak akan melebihi $n$"
  - key: "d"
    text: 'Untuk setiap vertex $v$ di $Q_n$, $\deg(v) = 2^n$'
  - key: "e"
    text: "$Q_6$ memiliki 64 vertex"
  - key: "f"
    text: "Pada $Q_4$, terdapat empat lintasan sederhana berbeda yang menghubungkan vertex 1010 dan 0101"
  - key: "g"
    text: '$\kappa(Q_n) = n$'
  - key: "h"
    text: "$Q_n$ memiliki $n2^{n-1}$ edge"
correct_choice:
  - "a"
  - "c"
  - "e"
  - "h"
rubric_typo_suspected: true
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UAS.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE quiz attempt review (graded submission export): Question 5, Mark 7.50 out of 15.00 (Partially correct)."
  - "Multi-select over one statement list. The official key marks four of the eight statements correct."
  - "The key marks statement g (kappa(Q_n) = n) as wrong, but vertex connectivity of the hypercube is n. Kept the key verbatim and flagged rubric_typo_suspected."
  - "Academic year and term come from the course breadcrumb (REG - Genap 2022/2023)."
---

## Problem

Misalkan $Q_n = (V_n, E_n)$ dengan $n > 0$ merupakan $n$-dimensional hypercube, tentukan pernyataan mana saja yang tepat terkait $Q_n$?

- $Q_4$ memiliki sirkuit hamilton
- $\lambda(Q_n) = 2^{n-1}$
- Panjang dari lintasan sederhana terpendek antara sembarang pasangan vertex di $Q_n$ tidak akan melebihi $n$
- Untuk setiap vertex $v$ di $Q_n$, $\deg(v) = 2^n$
- $Q_6$ memiliki 64 vertex
- Pada $Q_4$, terdapat empat lintasan sederhana berbeda yang menghubungkan vertex 1010 dan 0101
- $\kappa(Q_n) = n$
- $Q_n$ memiliki $n2^{n-1}$ edge

## Hint

The hypercube is the graph on the $2^n$ binary strings of length $n$, where two strings are adjacent when they differ in exactly one bit. Count vertices and edges, check the degree and the Hamming-distance diameter, and remember that a Hamiltonian circuit can be written as a Gray-code order.

## Solution

$Q_n$ has $2^n$ vertices, is $n$-regular, and has $n \cdot 2^{n-1}$ edges.

- **a:** $Q_4$ has a Hamilton circuit, for example the Gray-code order $0000,0001,0011,0010,0110,0111,0101,0100,1100,1101,1111,1110,1010,1011,1001,1000,0000$. Accurate.
- **b:** $\lambda(Q_n) = n$ (the edge connectivity equals the degree), while for $n \ge 3$, $2^{n-1} \neq n$. Not accurate.
- **c:** the shortest path between two vertices is their Hamming distance, which is at most $n$. Accurate.
- **d:** every vertex has degree $n$, not $2^n$. Not accurate.
- **e:** $|V(Q_6)| = 2^6 = 64$. Accurate.
- **f:** $1010$ and $0101$ differ in two bits, and an exhaustive count of simple paths between them in $Q_4$ gives 6432, not four. Not accurate.
- **g:** $\kappa(Q_n) = n$, the vertex connectivity of the hypercube equals its degree. Accurate.
- **h:** $|E(Q_n)| = n \cdot 2^{n-1}$. Accurate.

## Rubric Notes

Point weight printed in the source: Question 5, Mark 7.50 out of 15.00 (Partially correct).

Official correct answers (verbatim from the review):

- $Q_6$ memiliki 64 vertex
- $Q_4$ memiliki sirkuit hamilton
- $Q_n$ memiliki $n2^{n-1}$ edge
- Panjang dari lintasan sederhana terpendek antara sembarang pasangan vertex di $Q_n$ tidak akan melebihi $n$

[Verification Note: the review marks $\kappa(Q_n) = n$ as wrong, but vertex connectivity of an $n$-regular hypercube is $n$ (brute force gives $\kappa(Q_2) = 2$, $\kappa(Q_3) = 3$ and $\kappa(Q_4) = 4$). The key contradicts this standard result on that statement.]
