---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q97"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.3 Representing Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 97
question_label: "Exercise 6"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 617 / book p. 596)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How can the matrix representing a relation $R$ on a set $A$ be used to determine whether the relation is asymmetric?

## Hint

Asymmetry says that whenever $a$ is related to $b$, the reverse pair is absent, and a loop would be its own reverse.

## Solution

$R$ is asymmetric exactly when $(a, b) \in R$ implies $(b, a) \notin R$ for all $a, b \in A$. In the matrix $M_R$, this means that for every $i$ and $j$ at most one of the two entries $(M_R)_{ij}$ and $(M_R)_{ji}$ equals $1$. Equivalently $M_R \odot M_R^{T} = O$, where $M_R^{T}$ is the matrix of $R^{-1}$, $\odot$ is the Boolean product, and $O$ is the zero matrix. Taking $i = j$ shows that the condition forces every diagonal entry to be $0$, which matches the fact that a loop $(a, a)$ would violate asymmetry. To test a given matrix, compare each entry with its mirror image across the main diagonal and check that no mirrored pair consists of two $1$s.
