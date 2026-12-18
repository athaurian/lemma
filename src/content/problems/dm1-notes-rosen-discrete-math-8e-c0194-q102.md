---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q102"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 102
question_label: "2.6 #13"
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

In this exercise we show that matrix multiplication is associative. Suppose that $A$ is an $m \times p$ matrix, $B$ is a $p \times k$ matrix, and $C$ is a $k \times n$ matrix. Show that $A(BC) = (AB)C$.

## Hint

Both sides are $m \times n$. Write the $(i,j)$ entry of each as a triple sum and use distributivity and associativity of multiplication of numbers.

## Solution

Both $A(BC)$ and $(AB)C$ are $m \times n$. For the $(i,j)$ entry,

$$
\left(A(BC)\right)_{ij} = \sum_{q=1}^{p} a_{iq} (BC)_{qj} = \sum_{q=1}^{p} a_{iq} \sum_{r=1}^{k} b_{qr} c_{rj} = \sum_{q=1}^{p} \sum_{r=1}^{k} a_{iq} b_{qr} c_{rj}.
$$

Similarly,

$$
\left((AB)C\right)_{ij} = \sum_{r=1}^{k} (AB)_{ir} c_{rj} = \sum_{r=1}^{k} \left(\sum_{q=1}^{p} a_{iq} b_{qr}\right) c_{rj} = \sum_{r=1}^{k} \sum_{q=1}^{p} a_{iq} b_{qr} c_{rj}.
$$

The two double sums contain the same terms, differing only in the order of summation, so they are equal. Hence all entries agree and $A(BC) = (AB)C$.
