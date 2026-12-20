---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 31
question_label: "31"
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

Establish Formula (11) by using Formula (5) to show that
$$(AB)_{ij}=(c_1\mathbf{r}_1+c_2\mathbf{r}_2+\cdots+c_r\mathbf{r}_r)_{ij}$$
where $c_1,\dots,c_r$ are the column vectors of $A$ and $\mathbf{r}_1,\dots,\mathbf{r}_r$ are the row vectors of $B$.

## Hint

Write the right-hand side entry by entry: the $k$th summand $c_k\mathbf{r}_k$ is an outer product whose $(i,j)$ entry is a product of one entry of $A$ and one entry of $B$.

## Solution

Let $A$ be $m\times r$ and $B$ be $r\times n$. The $k$th summand of the expansion is $c_k\mathbf{r}_k$, where $c_k=\begin{bmatrix}a_{1k}\\a_{2k}\\ \vdots\\ a_{mk}\end{bmatrix}$ and $\mathbf{r}_k=\begin{bmatrix}b_{k1}&b_{k2}&\cdots&b_{kn}\end{bmatrix}$. Thus the $(i,j)$ entry of $c_k\mathbf{r}_k$ is $a_{ik}b_{kj}$, and
$$(c_1\mathbf{r}_1+\cdots+c_r\mathbf{r}_r)_{ij}=\sum_{k=1}^r a_{ik}b_{kj}.$$
By Formula (5) (the row-column rule), $\sum_{k=1}^r a_{ik}b_{kj}$ is exactly $(AB)_{ij}$. Hence $(AB)_{ij}=(c_1\mathbf{r}_1+\cdots+c_r\mathbf{r}_r)_{ij}$ for all $i,j$, which proves Formula (11).
