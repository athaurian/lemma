---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 31
question_label: "14.3 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

Prove that in Theorem C, Condition (3) implies Condition (2).

## Hint

Given two paths from $A$ to $B$, travel one and return along the other reversed to build a closed path.

## Solution

Condition (3): $\int_C \mathbf{F}\cdot d\mathbf{r} = 0$ for every closed path $C$ in $D$. To prove Condition (2), let $C_1$ and $C_2$ be two paths in $D$ from $A$ to $B$. The path formed by $C_1$ followed by $-C_2$ (the reverse of $C_2$) is closed, so
$$0 = \int_{C_1} \mathbf{F}\cdot d\mathbf{r} + \int_{-C_2} \mathbf{F}\cdot d\mathbf{r} = \int_{C_1} \mathbf{F}\cdot d\mathbf{r} - \int_{C_2} \mathbf{F}\cdot d\mathbf{r}.$$
Hence the integrals along $C_1$ and $C_2$ are equal, so the line integral is independent of path in $D$, which is Condition (2).
