---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: problem
    label: "Section 10.1 Exercise 18 (influence graph of Example 2)"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q018"
has_diagram: false
has_illegible: false
---

## Problem

What is the significance of a vertex basis in an influence graph (described in Example 2 of Section 10.1)? Find a vertex basis in the influence graph in that example.

## Hint

A directed edge from $x$ to $y$ means that $x$ can influence $y$; a vertex basis is a smallest set of people from whom every other person can be reached by a chain of influence.

## Solution

In an influence graph, a vertex basis is a minimal set of people who, by chains of influence, can reach everyone else: every person outside the basis is influenced, directly or indirectly, by somebody in it. It identifies the smallest group whose influence accounts for the whole group.

In the influence graph of Example 2 (vertices Linda, Brian, Deborah, Fred, Yvonne), Deborah and Yvonne have no incoming edges, and from them one reaches everybody: Deborah influences Linda directly and Brian and Fred directly (and through them everyone else), and Yvonne influences Brian and Fred directly. Since neither Deborah nor Yvonne can be reached from the other, both are needed. Hence a vertex basis is $\boxed{\{\text{Deborah}, \text{Yvonne}\}}$.

## Verification Note

The influence graph of Example 2 is the figure of the Section 10.1 Exercise 18 problem in the sibling chunk, referenced above.
