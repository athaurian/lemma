---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

31. Establish Formula (11) by using Formula (5) to show that
$$(AB)_{ij}=(c_1r_1+c_2r_2+\cdots+c_rr_r)_{ij}$$
where $c_1,c_2,\ldots,c_r$ are the column vectors of $A$, $r_1,r_2,\ldots,r_r$ are the row vectors of $B$, and $A$ is $m\times r$.

## Hint

Formula (5) is $(AB)_{ij}=\sum_k a_{ik}b_{kj}$, and the $ij$ entry of the outer product $c_kr_k$ is $a_{ik}b_{kj}$.

## Solution

By Formula (5), $(AB)_{ij}=\sum_{k=1}^{r}a_{ik}b_{kj}$.

For each $k$, the column vector $c_k$ of $A$ has $i$th entry $a_{ik}$ and the row vector $r_k$ of $B$ has $j$th entry $b_{kj}$. The matrix $c_kr_k$ therefore has $ij$ entry $a_{ik}b_{kj}$. Adding over $k$,
$$\Big(\sum_{k=1}^{r}c_kr_k\Big)_{ij}=\sum_{k=1}^{r}(c_kr_k)_{ij}=\sum_{k=1}^{r}a_{ik}b_{kj}=(AB)_{ij},$$
which is the claimed identity.
