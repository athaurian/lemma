---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q066"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 30
question_label: "10.2 Exercise 30"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that there are five young women and six young men on an island. Each woman is willing to marry some of the men on the island and each man is willing to marry any woman who is willing to marry him. Suppose that Anna is willing to marry Jason, Larry, and Matt; Barbara is willing to marry Kevin and Larry; Carol is willing to marry Jason, Nick, and Oscar; Diane is willing to marry Jason, Larry, Nick, and Oscar; and Elizabeth is willing to marry Jason and Matt.

a) Model the possible marriages on the island using a bipartite graph.
b) Find a matching of the young women and the young men on the island such that each young woman is matched with a young man whom she is willing to marry.
c) Is the matching you found in part (b) a complete matching? Is it a maximum matching?

## Hint

There are more men than women, so aim to saturate the women.

## Solution

a) Bipartite graph with women $\{$Anna, Barbara, Carol, Diane, Elizabeth$\}$ and men $\{$Jason, Larry, Matt, Kevin, Nick, Oscar$\}$; edges: Anna–Jason, Anna–Larry, Anna–Matt; Barbara–Kevin, Barbara–Larry; Carol–Jason, Carol–Nick, Carol–Oscar; Diane–Jason, Diane–Larry, Diane–Nick, Diane–Oscar; Elizabeth–Jason, Elizabeth–Matt.

b) Anna–Matt, Barbara–Kevin, Carol–Nick, Diane–Oscar, Elizabeth–Jason.

c) Each of the five women is matched, so it is a complete matching from the set of women. It is maximum: no matching can have more than five edges because there are only five women. (One man, Larry, is unmatched.)
