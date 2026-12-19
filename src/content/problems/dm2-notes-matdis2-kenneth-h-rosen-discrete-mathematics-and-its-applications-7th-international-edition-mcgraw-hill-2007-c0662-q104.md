---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q104"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 68
question_label: "10.2 Exercise 68"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Show that $(G^{conv})^{conv} = G$ whenever $G$ is a directed graph.

## Hint

Reversing every edge twice restores the original edges.

## Solution

Let $G = (V,E)$. Its converse is $G^{conv} = (V, F)$ where $(v,u) \in F$ iff $(u,v) \in E$. Applying the operation again, $(u,v)$ is an edge of $(G^{conv})^{conv}$ iff $(v,u) \in F$ iff $(u,v) \in E$. Hence the edge sets coincide, so $(G^{conv})^{conv} = G$.
