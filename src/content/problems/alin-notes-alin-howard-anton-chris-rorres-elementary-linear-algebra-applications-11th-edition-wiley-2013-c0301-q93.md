---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, show that $A$ and $B$ are not similar matrices.

4. $A=\begin{bmatrix}1&0&1\\2&0&2\\3&0&3\end{bmatrix}$, $B=\begin{bmatrix}1&1&0\\2&2&0\\0&1&1\end{bmatrix}$

## Hint

Similar matrices have the same rank, since multiplying by an invertible matrix does not change rank.

## Solution

If $B=P^{-1}AP$ with $P$ invertible, then $\text{rank}(B)=\text{rank}(P^{-1}AP)=\text{rank}(A)$, because multiplication by an invertible matrix preserves rank. Now the second column of $A$ is zero and the third column equals the first, so $\text{rank}(A)=1$. For $B$, the second row is twice the first, but the third row $[0,1,1]$ is not a multiple of $[1,1,0]$, so $\text{rank}(B)=2$. Since the ranks differ, $A$ and $B$ are not similar.

Alternatively, $A$ has eigenvalues $4,0,0$ (trace $4$ and rank $1$), while $B$ has eigenvalues $3,1,0$, so the eigenvalues already differ.
