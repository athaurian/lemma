---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q103"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 103
question_label: "2.6 #14"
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

The $n \times n$ matrix $A = [a_{ij}]$ is called a diagonal matrix if $a_{ij} = 0$ when $i \ne j$. Show that the product of two $n \times n$ diagonal matrices is again a diagonal matrix. Give a simple rule for determining this product.

## Hint

In $(AB)_{ij} = \sum_k a_{ik} b_{kj}$ every term vanishes when $i \ne j$: either $k \ne i$ (so $a_{ik} = 0$) or $k = i \ne j$ (so $b_{kj} = 0$).

## Solution

Let $A$ and $B$ be $n \times n$ diagonal matrices and let $C = AB$. For $i \ne j$,

$$
c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj}.
$$

Fix $k$. If $k \ne i$, then $a_{ik} = 0$. If $k = i$, then $b_{kj} = b_{ij} = 0$ because $i \ne j$ and $B$ is diagonal. Every term is zero, so $c_{ij} = 0$ and $C$ is diagonal.

For the diagonal entries, $c_{ii} = a_{ii} b_{ii}$ because all other terms in the sum vanish. Rule: the product of two diagonal matrices is diagonal, and its diagonal entries are the products of the corresponding diagonal entries of the factors.
