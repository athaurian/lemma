---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q44"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 65
question_label: "65"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q44.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 713)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a graph model and a path in your graph, as in Exercise 64, to solve the jealous husbands problem. Two married couples, each a husband and a wife, want to cross a river. They can only use a boat that can carry one or two people from one shore to the other shore. Each husband is extremely jealous and is not willing to leave his wife with the other husband, either in the boat or on shore. How can these four people reach the opposite shore?

## Hint

Model states by which people are on the starting shore and where the boat is. Forbid any shore where a wife is with another husband but without her own. Five crossings suffice.

## Solution

Label the couples $W_1, H_1$ and $W_2, H_2$. One legal sequence of five crossings is:

1. $W_1, H_1$ cross.
2. $H_1$ returns.
3. $H_1, H_2$ cross.
4. $W_1$ returns.
5. $W_1, W_2$ cross.

Checking the shores after each trip. After 1: $\{W_1, H_1\}$ and $\{W_2, H_2\}$. After 2: $\{W_1\}$ and $\{H_1, W_2, H_2\}$. After 3: $\{W_1, H_1, H_2\}$ and $\{W_2\}$. After 4: $\{H_1, H_2\}$ and $\{W_1, W_2\}$. After 5: everyone is across. At every stage each wife is either with her own husband or with no other husband, so no husband is ever jealous.

The graph has one vertex per legal distribution of the four people with the boat's shore, and an edge per legal boat trip. A shortest path from the initial state to the final one gives the crossing sequence above (the script below verifies it).

## Verification Note

The script below builds the state graph and confirms that the puzzle is solvable in 5 crossings, the minimum.
