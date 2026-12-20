---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es15"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 74 / book p. 60)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that if $B$ is obtained from $A$ by performing a sequence of elementary row operations, then there is a second sequence of elementary row operations, which when applied to $B$ recovers $A$.

## Hint

Each elementary row operation has an inverse of the same type.

## Solution

Let $B=E_k\cdots E_1A$ be the result of the sequence $E_1,\dots,E_k$. Each elementary row operation is invertible: swapping two rows is its own inverse, multiplying a row by $c\neq0$ is undone by multiplying by $1/c$, and adding $c$ times row $i$ to row $j$ is undone by adding $-c$ times row $i$ to row $j$. The elementary matrices $E_i$ are therefore invertible and
$$A=E_1^{-1}\cdots E_k^{-1}B.$$
Since the inverse of an elementary matrix is again elementary (Theorem 1.5.2), applying the operations $E_k^{-1},\dots,E_1^{-1}$ in that order to $B$ recovers $A$.
