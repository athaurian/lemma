---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es17"
question_number: 37
question_label: "37"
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

Let $A=[a_{ij}]$ be an $n\times n$ matrix. Determine whether $A$ is symmetric.

(a) $a_{ij}=i^2+j^2$
(b) $a_{ij}=i^2-j^2$
(c) $a_{ij}=2i+2j$
(d) $a_{ij}=2i^2+2j^3$

## Hint

$A$ is symmetric exactly when $a_{ij}=a_{ji}$ for all $i,j$.

## Solution

(a) Symmetric, since $i^2+j^2=j^2+i^2$.

(b) Not symmetric: $i^2-j^2=-(j^2-i^2)$ changes sign when $i,j$ are exchanged (for example $a_{12}=-3$ but $a_{21}=3$).

(c) Symmetric, since $2i+2j=2j+2i$.

(d) Not symmetric: $2i^2+2j^3\neq2j^2+2i^3$ in general (for example $a_{12}=10$ but $a_{21}=14$).
