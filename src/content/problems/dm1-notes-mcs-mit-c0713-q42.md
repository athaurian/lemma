---
id: "dm1-notes-mcs-mit-c0713-q42"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 66
question_label: "Problem 15.66"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q42.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 735-736 / book pp. 727-728)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.66.

In a standard 52-card deck (13 ranks and 4 suits), a hand is a 5-card subset of the set of 52 cards. Express the answer to each part as a formula using factorial, binomial, or multinomial notation.

(a) Let $H$ be the set of all hands. What is $|H|$?

(b) Let $H_{NP}$ be the set of all hands that include no pairs; that is, no two cards in the hand have the same rank. What is $|H_{NP}|$?

(c) Let $H_S$ be the set of all hands that are straights, that is, the ranks of the five cards are consecutive. The order of the ranks is $(A,2,3,4,5,6,7,8,9,10,J,Q,K,A)$; note that $A$ appears twice. What is $|H_S|$?

(d) Let $H_F$ be the set of all hands that are flushes, that is, the suits of the five cards are identical. What is $|H_F|$?

(e) Let $H_{SF}$ be the set of all straight flush hands, that is, the hand is both a straight and a flush. What is $|H_{SF}|$?

(f) Let $H_{HC}$ be the set of all high-card hands; that is, hands that do not include pairs, are not straights, and are not flushes. Write a formula for $|H_{HC}|$ in terms of $|H_{NP}|$, $|H_S|$, $|H_F|$, $|H_{SF}|$.

## Hint

Count rank choices and suit choices separately. For (c) there are 10 consecutive rank windows in the listed order. For (f) apply Inclusion-Exclusion to the no-pair hands, subtracting straights and flushes and adding back their intersection.

## Solution

(a) $|H| = \boxed{\binom{52}{5}}$.

(b) Choose 5 distinct ranks, then a suit for each: $|H_{NP}| = \boxed{\binom{13}{5}4^5}$.

(c) The rank order lists 14 entries with A at both ends, giving $14-5+1 = 10$ windows of five consecutive ranks. Each window allows any suit for each card: $|H_S| = \boxed{10\cdot 4^5}$.

(d) Choose a suit and 5 ranks: $|H_F| = \boxed{4\binom{13}{5}}$.

(e) A straight flush is a rank window together with one suit: $|H_{SF}| = \boxed{10\cdot 4}$.

(f) Every straight and every flush has no pairs, so

$$|H_{HC}| = \boxed{|H_{NP}| - |H_S| - |H_F| + |H_{SF}|}.$$
