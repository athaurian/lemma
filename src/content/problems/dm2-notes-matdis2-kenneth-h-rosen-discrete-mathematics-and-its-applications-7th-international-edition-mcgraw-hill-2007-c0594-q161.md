---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q161"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 161
question_label: "Exercise 34"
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

Adapt Warshall's algorithm to find the reflexive closure of the transitive closure of a relation on a set with $n$ elements.

## Hint

Initialize the matrix with the diagonal already filled, so that the Warshall pass computes the transitive closure of $R \cup \Delta$.

## Solution

Set $W := M_R \lor I_n$ and run the usual Warshall loop: for $k = 1$ to $n$, for all $i$ and $j$ set $w_{ij} := w_{ij} \lor (w_{ik} \land w_{kj})$. The final matrix is $M_{(R \cup \Delta)^{*}}$, and

$$(R \cup \Delta)^{*} = R^{*} \cup \Delta,$$

because a path in $R \cup \Delta$ either uses at least one edge of $R$ or consists only of loops. Hence the output is the matrix of the reflexive closure of the transitive closure.

Equivalently, run the original Warshall algorithm on $M_R$ and then set $w_{ii} := 1$ for every $i$. The initialization variant is correct because Warshall's algorithm returns the transitive closure of the relation described by its input matrix, and adding the loops to the input has exactly the effect of joining $I_n$ at the end.
