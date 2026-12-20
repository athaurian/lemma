---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q29"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove: If $AB$ and $BA$ are both defined, then $AB$ and $BA$ are square matrices.

(b) Prove: If $A$ is an $m\times n$ matrix and $A(BA)$ is defined, then $B$ is an $n\times m$ matrix.

## Hint

Track the sizes: for $A$ of size $m\times n$ and $B$ of size $p\times q$, the products impose $n=p$ for $AB$ and $q=m$ for $BA$.

## Solution

(a) Let $A$ be $m\times n$ and $B$ be $p\times q$. For $AB$ to be defined we need $n=p$, and for $BA$ to be defined we need $q=m$. Then $AB$ has size $m\times q=m\times m$ and $BA$ has size $p\times n=n\times n$. Both are square.

(b) Let $A$ be $m\times n$ and $B$ be $p\times q$. For $BA$ to be defined, $q=m$. Then $BA$ is $p\times n$, and for $A(BA)$ to be defined the number of rows of $BA$ must equal the number of columns of $A$, that is, $p=n$. Hence $B$ has size $n\times m$.
