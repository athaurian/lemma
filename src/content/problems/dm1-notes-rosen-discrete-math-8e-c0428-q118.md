---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q118"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 40
question_label: "6.2 Exercise 40"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q118.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 451)"
rubric_files: []
has_diagram: false
---

## Problem

Find the least number of cables required to connect eight computers to four printers to guarantee that for every choice of four of the eight computers, these four computers can directly access four different printers. Justify your answer.

## Hint

By Hall's theorem the condition is that the four chosen computers have all four printers as neighbors. Show this is equivalent to each printer being connected to at least five computers.

## Solution

The requirement is that every 4-element set $S$ of computers can be matched to the 4 printers, which by Hall's theorem holds exactly when the neighborhood of every such $S$ is all four printers.

A printer $p$ is missing from the neighborhood of $S$ exactly when all 4 computers of $S$ are disconnected from $p$. So the condition is equivalent to: each printer is disconnected from at most 3 computers, that is, each printer is connected to at least $8 - 3 = 5$ computers.

Hence at least $4 \cdot 5 = \boxed{20}$ cables are needed, and 20 suffice: for instance, connect printer $j$ to the five computers $j, j+1, j+2, j+3, j+4 \pmod 8$. Then any 4 computers contain a neighbor of each printer, so a matching exists.
