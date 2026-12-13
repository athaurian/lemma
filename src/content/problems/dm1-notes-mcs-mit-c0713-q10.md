---
id: "dm1-notes-mcs-mit-c0713-q10"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "other"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 34
question_label: "Problem 15.34"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q10.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 718-719 / book pp. 710-711)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "The suit symbols of the example hand on page 718 could not be recovered from the text layer, so they are marked ILLEGIBLE."
---

## Problem

Problem 15.34.

Indicate how many 5-card hands there are of each of the following kinds.

(a) A Sequence is a hand consisting of five consecutive cards of any suit, such as $5\,6\,7\,8\,9$ [ILLEGIBLE: mcs_mit.pdf, page 718 - suit symbols of the example hand]:

Note that an ace may either be high (as in 10-J-Q-K-A), or low (as in A-2-3-4-5), but can't go "around the corner" (that is, Q-K-A-2-3 is not a sequence).

How many different Sequence hands are possible?

(b) A Matching Suit is a hand consisting of cards that are all of the same suit in any order.

How many different Matching Suit hands are possible?

(c) A Straight Flush is a hand that is both a Sequence and a Matching Suit.

How many different Straight Flush hands are possible?

(d) A Straight is a hand that is a Sequence but not a Matching Suit.

How many possible Straights are there?

(e) A Flush is a hand that is a Matching Suit but not a Sequence.

How many possible Flushes are there?

## Hint

A 5-card hand is a subset of the 52 cards. Count Sequences by choosing a run of five consecutive ranks and then a suit for each card, and use the Division Rule for the overlapping categories in (c)-(e).

## Solution

The rank runs of five consecutive cards are A-2-3-4-5, 2-3-4-5-6, ..., 10-J-Q-K-A, so there are 10 of them.

(a) A Sequence is determined by its rank run (10 choices) and a suit for each of the 5 cards ($4^5$ choices), so there are

$$10\cdot 4^5 = \boxed{10{,}240}.$$

(b) A Matching Suit hand is determined by its suit (4 choices) and 5 of the 13 ranks ($\binom{13}{5}=1287$), so there are

$$4\cdot\binom{13}{5} = \boxed{5{,}148}.$$

(c) A Straight Flush is a rank run together with one common suit: $10\cdot 4 = \boxed{40}$.

(d) A Straight is a Sequence that is not a Matching Suit: $10{,}240 - 40 = \boxed{10{,}200}$.

(e) A Flush is a Matching Suit hand that is not a Sequence: $5{,}148 - 40 = \boxed{5{,}108}$.

The overlaps are handled by (c). The 40 straight flushes are counted once in both (a) and (b), so they are subtracted from each to obtain the "not" categories (d) and (e).
