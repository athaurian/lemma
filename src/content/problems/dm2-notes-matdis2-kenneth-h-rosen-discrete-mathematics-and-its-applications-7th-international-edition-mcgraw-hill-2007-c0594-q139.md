---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q139"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 139
question_label: "Exercise 12"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the relation $R$ on the finite set $A$ is represented by the matrix $M_R$. Show that the matrix that represents the reflexive closure of $R$ is $M_R \lor I_n$.

## Hint

The matrix of a union of relations is the Boolean join of their matrices, and the diagonal relation has matrix $I_n$.

## Solution

Let $A = \{a_1, \dots, a_n\}$ and let $\Delta = \{(a_i, a_i) \mid 1 \le i \le n\}$. The reflexive closure is $R \cup \Delta$. For zero-one matrices, the $(i, j)$ entry of $M_{R \cup \Delta}$ is $1$ exactly when $(a_i, a_j) \in R \cup \Delta$, that is, exactly when $(M_R)_{ij} = 1$ or $(a_i, a_j) \in \Delta$. Since $(a_i, a_j) \in \Delta$ if and only if $i = j$, the matrix of $\Delta$ is the identity matrix $I_n$. Therefore

$$M_{R \cup \Delta} = M_R \lor I_n.$$

Equivalently, entry-wise, $(M_R \lor I_n)_{ij} = (M_R)_{ij} \lor (I_n)_{ij}$.
