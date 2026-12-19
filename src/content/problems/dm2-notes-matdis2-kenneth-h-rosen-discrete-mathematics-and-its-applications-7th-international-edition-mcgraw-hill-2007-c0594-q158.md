---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q158"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 158
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Algorithms have been devised that use $O(n^{2.8})$ bit operations to compute the Boolean product of two $n \times n$ zero–one matrices. Assuming that these algorithms can be used, give big-$O$ estimates for the number of bit operations using Algorithm 1 and using Warshall's algorithm to find the transitive closure of a relation on a set with $n$ elements.

## Hint

Count how many Boolean matrix products each algorithm performs and what each product costs.

## Solution

Algorithm 1 computes $R, R^2, \dots, R^n$ by successive Boolean products with $M_R$, which is $n - 1$ products of $n \times n$ zero-one matrices. With an $O(n^{2.8})$ Boolean product this costs

$$O(n \cdot n^{2.8}) = O(n^{3.8})$$

bit operations. With the ordinary $O(n^3)$ Boolean product it would cost $O(n^4)$.

Warshall's algorithm runs $n$ passes over the $n^2$ entries of the matrix, and each update $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$ uses a constant number of bit operations. It therefore costs

$$O(n \cdot n^2) = O(n^3)$$

bit operations.

Warshall's algorithm is asymptotically better in both cases: $O(n^3)$ against $O(n^{3.8})$ with fast Boolean multiplication, and against $O(n^4)$ with the ordinary one.
