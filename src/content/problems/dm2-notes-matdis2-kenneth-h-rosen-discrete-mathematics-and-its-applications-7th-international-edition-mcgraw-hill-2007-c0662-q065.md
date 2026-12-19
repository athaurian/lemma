---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q065"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 29
question_label: "10.2 Exercise 29"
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

Suppose that there are five young women and five young men on an island. Each man is willing to marry some of the women on the island and each woman is willing to marry any man who is willing to marry her. Suppose that Sandeep is willing to marry Tina and Vandana; Barry is willing to marry Tina, Xia, and Uma; Teja is willing to marry Tina and Zelda; Anil is willing to marry Vandana and Zelda; and Emilio is willing to marry Tina and Zelda. Use Hall's theorem to show there is no matching of the young men and young women on the island such that each young man is matched with a young woman he is willing to marry.

## Hint

Find a set of men whose combined willing women number fewer than the men.

## Solution

Consider the set $A = \{$Sandeep, Teja, Anil, Emilio$\}$ of four men. Their willing women are $\{$Tina, Vandana$\} \cup \{$Tina, Zelda$\} \cup \{$Vandana, Zelda$\} \cup \{$Tina, Zelda$\} = \{$Tina, Vandana, Zelda$\}$, so $|N(A)| = 3 < 4 = |A|$. Hall's theorem (a matching saturating the men exists only if $|N(A)| \ge |A|$ for every set of men) therefore shows that no such matching exists.
