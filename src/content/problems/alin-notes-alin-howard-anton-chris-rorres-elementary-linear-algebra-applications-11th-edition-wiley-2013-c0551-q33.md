---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q33"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q33.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 582 / book p. 568)"
rubric_files: []
has_diagram: false
---

## Problem

4. (a) Compute the matrix product $M^TM$ for the vertex matrix $M$ in Example 1.

(b) Verify that the $k$th diagonal entry of $M^TM$ is the number of family members who influence the $k$th family member. Why is this true?

(c) Find a similar interpretation for the values of the nondiagonal entries of $M^TM$.

## Hint

The $k$th column of $M$ records who influences the $k$th family member, so the $(k,k)$ entry of $M^TM$ is that column dotted with itself. The $(i,j)$ entry is column $i$ dotted with column $j$.

## Solution

In Example 1, with the family members ordered $M, F, D, OS, YS$,
$$M = \begin{bmatrix} 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

(a)
$$M^TM = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 2 & 1 \\ 0 & 0 & 0 & 1 & 2 \end{bmatrix}.$$

(b) The $(k,k)$ entry of $M^TM$ is the dot product of column $k$ of $M$ with itself, which is the number of $1$s in that column. Column $k$ has a $1$ in row $j$ exactly when $j$ influences $k$, so this count is the number of family members who influence the $k$th member. Here the diagonal entries are $1, 1, 1, 2, 2$: the daughter influences $F$ alone, and the two sons are influenced by two members each (the mother and father influence $OS$, and the father and oldest son influence $YS$).

(c) The $(i,j)$ entry of $M^TM$ is column $i$ dotted with column $j$, which counts the members who influence both $i$ and $j$. For example, the $(3,4)$ entry is $1$ (the mother influences both the daughter and the oldest son) and the $(4,5)$ entry is $1$ (the father influences both sons).
