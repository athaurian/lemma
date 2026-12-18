---
id: "dm1-notes-mcs-mit-c0713-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 43
question_label: "Problem 15.43"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 722 / book p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.43.

The Magician can determine the 5th card in a poker hand when his Assisant reveals the other 4 cards. Describe a similar method for determining 2 hidden cards in a hand of 9 cards when your Assisant reveals the other 7 cards.

## Hint

Count. The Assistant can produce any ordering of the 7 revealed cards, so the ordering alone has $7! = 5040$ possible patterns, while the two hidden cards form one of only $\binom{52}{2} = 1326$ pairs. Use the ordering of the 7 cards to encode the pair.

## Solution

Fix a total order on the 52 cards and a bijection $\phi$ from the $\binom{52}{2} = 1326$ two-card subsets to a 1326-element subset of the $7! = 5040$ permutations of $\{1,\ldots,7\}$, which exists because $1326 \le 5040$.

Method. Given a 9-card hand, the Assistant hides the two smallest cards $x < y$ (in the fixed order) and keeps the other seven $s_1 < s_2 < \cdots < s_7$.

1. The hidden pair $\{x,y\}$ determines the permutation $\pi = \phi(\{x,y\})$.
2. The Assistant lays out the seven cards in the order $s_{\pi(1)}, s_{\pi(2)}, \ldots, s_{\pi(7)}$, that is, the relative order of the displayed cards is exactly $\pi$.

The Magician sees seven cards in some order. Sorting them mentally as $s_1<\cdots<s_7$, he reads off the relative order permutation $\pi$, computes the pair $\phi^{-1}(\pi)$, and announces those two cards as the hidden ones.

This is valid because every permutation of seven cards can be realized by the Assistant, the pair is recoverable from the message alone, and the two hidden cards are never shown. Note also the counting prerequisite $\binom{52}{9} \le P(52,7)$, which holds since

$$\frac{\binom{52}{9}}{P(52,7)} = \frac{52!/(9!\,43!)}{52!/45!} = \frac{45\cdot 44}{9!} = \frac{1980}{362880}<1.$$
