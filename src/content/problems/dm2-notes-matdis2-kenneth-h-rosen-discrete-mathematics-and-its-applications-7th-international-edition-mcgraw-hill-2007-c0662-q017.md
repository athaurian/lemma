---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q017"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 17
question_label: "10.1 Exercise 17"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

We can use a graph to represent whether two people were alive at the same time. Draw such a graph to represent whether each pair of the mathematicians and computer scientists with biographies in the first five chapters of this book who died before 1900 were contemporaneous. (Assume two people lived at the same time if they were alive during the same year.)

## Hint

Give each person a vertex and join two vertices when the life intervals of the people overlap.

## Solution

Model each person by a vertex and draw an edge between two vertices exactly when the two life intervals $[\text{birth}, \text{death}]$ intersect, that is, when $\max(\text{births}) \le \min(\text{deaths})$. The result is an interval graph: the vertices can be ordered along a line by birth year, and each vertex is adjacent exactly to the vertices whose intervals overlap its own.

For example, among biographers of Chapters 1-5 who died before 1900, Leibniz (1646-1716), Euler (1707-1783), Gauss (1777-1855), De Morgan (1806-1871) and Boole (1815-1864) give edges $\{$Leibniz,Euler$\}$, $\{$Euler,Gauss$\}$, $\{$Gauss,De Morgan$\}$, $\{$Gauss,Boole$\}$, $\{$De Morgan,Boole$\}$, with no edge between Leibniz and Gauss (Gauss was born after Leibniz died) or between Euler and De Morgan. The exact vertex list is the set of people whose biographies appear in the first five chapters of the book and who died before 1900; the edge rule above is what the graph records.
