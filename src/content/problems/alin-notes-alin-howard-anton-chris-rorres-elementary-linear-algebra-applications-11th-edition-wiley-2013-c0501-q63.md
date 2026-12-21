---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-es91"
question_number: 20
question_label: "TF"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: ["False","False","True","True","True"]
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 514 / book p. 500)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(e) determine whether the statement is true or false, and justify your answer.

(a) Every square matrix has an $LU$-decomposition.

(b) If a square matrix $A$ is row equivalent to an upper triangular matrix $U$, then $A$ has an $LU$-decomposition.

(c) If $L_1, L_2, \dots, L_k$ are $n \times n$ lower triangular matrices, then the product $L_1L_2 \cdots L_k$ is lower triangular.

(d) If an invertible matrix $A$ has an $LU$-decomposition, then $A$ has a unique $LDU$-decomposition.

(e) Every square matrix has a $PLU$-decomposition.

## Hint

Recall that $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ has no $LU$-decomposition, and that a $PLU$-decomposition always exists.

## Solution

(a) False. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ has no $LU$-decomposition (Exercise 10).

(b) False. $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ is row equivalent to $I_2$, which is upper triangular, but it has no $LU$-decomposition. Row equivalence permits row interchanges, which $LU$-decompositions exclude.

(c) True. The product of two lower triangular matrices is lower triangular, since the $(i,j)$ entry of the product with $i < j$ is a sum of terms $a_{ik}b_{kj}$ that vanish whenever $k > i$ or $j > k > i$. Induction on $k$ gives the claim.

(d) True. If $A$ is invertible and has an $LU$-decomposition, then all diagonal entries of $U$ are nonzero. Shifting the diagonal of $L$ to a diagonal matrix $D$ and normalizing gives $A = LDU$ with $L$ and $U$ unit triangular. Uniqueness follows as in Exercise 18: from $L_1D_1U_1 = L_2D_2U_2$ one gets $L_2^{-1}L_1 = D_2U_2U_1^{-1}D_1^{-1}$, which is both unit lower and upper triangular, hence $I$.

(e) True. This is Exercise 19: perform all row interchanges first and then eliminate.
