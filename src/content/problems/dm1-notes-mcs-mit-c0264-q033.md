---
id: "dm1-notes-mcs-mit-c0264-q033"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 33
question_label: "7.33"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0264-q033.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 293-294 / book pp. 285-286)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In the game Tic-Tac-Toe, there are nine first-move games corresponding to the nine boxes that player-1 could mark with an "X".

Each of these nine games will themselves have eight first-move games corresponding to where the second player can mark his "O", for a total of 72 "second-move" games.

Answer the following questions about the subsequent Tic-Tac-Toe games.

(a) How many third-move games are there where player-1 can mark his second "X"?

(b) What is the first level where this simple pattern of calculating how many first moves are possible in each subsequent game stops working?

## Hint

For (a) multiply the number of choices at each of the first three moves. For (b) ask at which move a player can first have won, since a won game has no next move.

## Solution

(a) Player-1 has 9 choices for the first X, player-2 has 8 choices for the O, and player-1 has 7 choices for the second X, so there are
$$9 \cdot 8 \cdot 7 = \boxed{504}$$
third-move games.

(b) The pattern assigns $9 \cdot 8 \cdots (10-d)$ games after $d$ moves. It stops working at the 6th move: the earliest a player can win is on move 5 (player-1's third X), so among the 5-move games some are already finished and have no 6th move. The count of 6th-move games is $54720$, less than the predicted $9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 = 60480$. The verification script `pipeline/verify/dm1-notes-mcs-mit-c0264-q033.py` confirms that the counts agree through move 5 and first differ at move 6.
