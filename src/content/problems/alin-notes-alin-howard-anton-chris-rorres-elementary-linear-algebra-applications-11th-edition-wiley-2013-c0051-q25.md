---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q25"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q25.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 51 / book p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

Find a $4\times4$ matrix $A=[a_{ij}]$ whose entries satisfy the stated condition.

(a) $a_{ij}=i+j$
(b) $a_{ij}=i^{j-1}$
(c) $a_{ij}=\begin{cases}1&\text{if }|i-j|>1\\-1&\text{if }|i-j|\le1\end{cases}$

## Hint

Substitute the row index $i$ and column index $j$ into each formula.

## Solution

(a) $A=\begin{bmatrix}2&3&4&5\\3&4&5&6\\4&5&6&7\\5&6&7&8\end{bmatrix}$

(b) $A=\begin{bmatrix}1&1&1&1\\1&2&4&8\\1&3&9&27\\1&4&16&64\end{bmatrix}$

(c) $A=\begin{bmatrix}-1&-1&1&1\\-1&-1&-1&1\\1&-1&-1&-1\\1&1&-1&-1\end{bmatrix}$
