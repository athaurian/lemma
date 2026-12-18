---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q101"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 101
question_label: "2.6 #12"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

In this exercise we show that matrix multiplication is distributive over matrix addition.

a) Suppose that $A$ and $B$ are $m \times k$ matrices and that $C$ is a $k \times n$ matrix. Show that $(A + B)C = AC + BC$.

b) Suppose that $C$ is an $m \times k$ matrix and that $A$ and $B$ are $k \times n$ matrices. Show that $C(A + B) = CA + CB$.

## Hint

Compare the $(i,j)$ entries. Each is a sum over the same index $k$ of products of entries, and the distributive law of numbers applies.

## Solution

a) The $(i,j)$ entry of $(A + B)C$ is

$$
\sum_{k} (a_{ik} + b_{ik})\,c_{kj} = \sum_{k} a_{ik} c_{kj} + \sum_{k} b_{ik} c_{kj},
$$

which is exactly the $(i,j)$ entry of $AC + BC$.

b) The $(i,j)$ entry of $C(A + B)$ is

$$
\sum_{k} c_{ik}\,(a_{kj} + b_{kj}) = \sum_{k} c_{ik} a_{kj} + \sum_{k} c_{ik} b_{kj},
$$

which is exactly the $(i,j)$ entry of $CA + CB$.
