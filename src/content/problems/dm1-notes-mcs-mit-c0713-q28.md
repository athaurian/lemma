---
id: "dm1-notes-mcs-mit-c0713-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 52
question_label: "Problem 15.52"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q28.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 726 / book p. 718)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.52.

A standard 52 card deck has 13 cards of each suit. Use the Pigeonhole Principle to determine the smallest $k$ such that every set of $k$ cards from the deck contains five cards of the same suit (called a flush). Clearly indicate what are the pigeons, holes, and rules for assigning a pigeon to a hole.

## Hint

The holes are the four suits. With four cards per suit nothing is forced, and one more card forces a fifth card in some suit.

## Solution

- **Pigeons:** the $k$ selected cards.
- **Holes:** the four suits, with the rule that each card is assigned to its suit.

With $k = 16$ the 16 cards could be 4 of each suit, which contains no flush. With $k = 17$, some suit receives at least $\lceil 17/4 \rceil = 5$ cards, which is a flush. Hence the smallest $k$ is $\boxed{17}$.
