---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

3. For the strictly determined games with the following payoff matrices, find optimal strategies for the two players, and find the values of the games.

(a) $\begin{bmatrix} 5 & 2 \\ 7 & 3 \end{bmatrix}$

(b) $\begin{bmatrix} -3 & -2 \\ 2 & 4 \\ -4 & 1 \end{bmatrix}$

(c) $\begin{bmatrix} 2 & -2 & 0 \\ -6 & 0 & -5 \\ 5 & 2 & 3 \end{bmatrix}$

(d) $\begin{bmatrix} -3 & 2 & -1 \\ -2 & -1 & 5 \\ -4 & 1 & 0 \\ -3 & 4 & 6 \end{bmatrix}$

## Hint

A saddle point is an entry that is smallest in its row and largest in its column. The corresponding pure strategies are optimal and the value is that entry.

## Solution

(a) $a_{22} = 3$ is the smallest entry of row 2 and the largest of column 2. Value $3$, with $p^* = (0,1)$ and $q^* = (0,1)$.

(b) $a_{21} = 2$ is the smallest entry of row 2 and the largest of column 1. Value $2$, with $p^* = (0,1,0)$ and $q^* = (1,0)$.

(c) $a_{32} = 2$ is the smallest entry of row 3 and the largest of column 2. Value $2$, with $p^* = (0,0,1)$ and $q^* = (0,1,0)$.

(d) $a_{21} = -2$ is the smallest entry of row 2 and the largest of column 1. Value $-2$, with $p^* = (0,1,0,0)$ and $q^* = (1,0,0)$.
