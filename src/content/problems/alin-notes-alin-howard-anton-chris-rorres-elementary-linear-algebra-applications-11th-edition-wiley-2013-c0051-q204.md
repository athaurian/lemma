---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q204"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 46
question_label: "46"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 88 / book p. 74)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If the matrices $A$ and $B$ are both upper triangular or both lower triangular, then the diagonal entries of both $AB$ and $BA$ are the products of the diagonal entries of $A$ and $B$.

## Hint

In the $(i,i)$ entry of $AB$ every summand with $k\neq i$ vanishes, so it reduces to $a_{ii}b_{ii}$.

## Solution

Assume $A$ and $B$ are upper triangular. Then for $k<i$, $a_{ik}=0$, and for $k>i$, $b_{ki}=0$. Hence
$$(AB)_{ii}=\sum_k a_{ik}b_{ki}=a_{ii}b_{ii}.$$
The same computation applied to $BA$ gives $(BA)_{ii}=b_{ii}a_{ii}=a_{ii}b_{ii}$. For lower triangular matrices the same argument works with the inequalities reversed. Thus in both cases the diagonal entries of $AB$ and $BA$ are the products of the corresponding diagonal entries of $A$ and $B$.
