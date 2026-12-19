---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q025"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 25
question_label: "10.1 Exercise 25"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 672)"
rubric_files: []
has_diagram: false
---

## Problem

How can a graph that models e-mail messages sent in a network be used to find people who have recently changed their primary e-mail address?

## Hint

Compare the graphs before and after the change: a person's correspondents stay the same even when the address changes.

## Solution

Build the e-mail multigraph for a period before the change and for a period after it. A person who changed address leaves a vertex $v$ whose incident edges (the same correspondents, in the same directions, with similar multiplicities) disappear, and a new vertex $w$ appears with an almost identical incident pattern. Matching each disappearing vertex with an appearing vertex that has the same neighborhood and similar multiplicities identifies the new address. Highly active addresses with distinctive patterns are matched reliably; isolated addresses are ambiguous.
