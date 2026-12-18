---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q104"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 26
question_label: "6.2 Exercise 26"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 450)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that 21 girls and 21 boys enter a mathematics competition. Furthermore, suppose that each entrant solves at most six questions, and for every boy-girl pair, there is at least one question that they both solved. Show that there is a question that was solved by at least three girls and at least three boys.

## Hint

Build a $21 \times 21$ table of boys against girls and call a question "boy-colored" if at least 3 boys solved it and "girl-colored" if at least 3 girls solved it. Show that each row has at least 11 girl-colored cells and each column at least 11 boy-colored cells, then count.

## Solution

For each question, call it a *boy question* if at least 3 boys solved it and a *girl question* if at least 3 girls solved it. Suppose no question is both.

Build a $21 \times 21$ table whose rows are boys and columns are girls. In cell $(b, g)$ write a question solved by both $b$ and $g$ (one exists by hypothesis), and color the cell by the color of that question.

*Claim:* every row contains at least 11 girl-colored cells, and every column at least 11 boy-colored cells.

To see this for a boy $b$: each of his questions has at most 2 boys or is a girl question. If all his (at most 6) questions had at most 2 girls, he would share a question with at most $6 \cdot 2 = 12$ girls, contrary to the 21 girls. So at least one of his questions is a girl question, and hence at most 5 of his questions are not girl questions. Those at most 5 questions have at most 2 girls each, so at most 10 girls are reached only through them. The remaining at least $21 - 10 = 11$ girls share a girl question with $b$, so his row has at least 11 girl-colored cells. The column argument is symmetric.

Summing over rows and columns gives at least $21 \cdot 11$ girl-colored cells and at least $21 \cdot 11$ boy-colored cells, that is at least $462$ colored cells in a table with only $441$ cells. Hence some cell is both girl-colored and boy-colored, meaning the question written there was solved by at least 3 girls and at least 3 boys, a contradiction. Therefore some question is both.
