---
id: "dm1-notes-mcs-mit-c0713-q02"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 26
question_label: "Problem 15.26"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q02.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 714 / book p. 706)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.26.

Suppose that two identical 52-card decks are mixed together. Write a simple formula for the number of distinct permutations of the 104 cards.

## Hint

The 104 cards are not all distinct, since every card of one deck has an identical twin in the other. Count all orderings as if the cards were distinct, then apply the Division Rule.

## Solution

If the 104 cards were all distinct there would be $104!$ orderings. Each card value appears exactly twice (once per deck), and swapping the two identical copies of a card leaves the arrangement unchanged. There are $2!$ orderings of the two copies of each of the 52 cards, so by the Division Rule the number of distinct permutations is

$$\boxed{\frac{104!}{(2!)^{52}}}.$$

Equivalently, it is the multinomial coefficient $\binom{104}{2,2,\ldots,2}$ with 52 parts equal to 2.
