---
id: "dm1-notes-mcs-mit-c0663-q23"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Problems (Cardinality Rules)"
paper_slug: "mcs-2018-ch15"
question_number: 23
question_label: "15.23"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 710-711)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In a standard 52-card deck, each card has one of thirteen ranks in the set $R$ and one of four suits in the set $S$ where
$$R := \{A, 2, \ldots, 10, J, Q, K\},$$
$$S := \{\clubsuit, \diamondsuit, \heartsuit, \spadesuit\}.$$
A 5-card hand is a set of five distinct cards from the deck.

For each part describe a bijection between a set that can easily be counted using the Product and Sum Rules of Ch. 15.1, and the set of hands matching the specification. Give bijections, not numerical answers.

For instance, consider the set of 5-card hands containing all 4 suits. Each such hand must have 2 cards of one suit. We can describe a bijection between such hands and the set $S \times R_2 \times R^3$ where $R_2$ is the set of two-element subsets of $R$. Namely, an element
$$(s, \{r_1, r_2\}, (r_3, r_4, r_5)) \in S \times R_2 \times R^3$$
indicates

1. the repeated suit $s \in S$,
2. the set $\{r_1, r_2\} \in R_2$ of ranks of the cards of suit $s$ and
3. the ranks $(r_3, r_4, r_5)$ of the remaining three cards, listed in increasing suit order where
$$\clubsuit \prec \diamondsuit \prec \heartsuit \prec \spadesuit.$$

For example,
$$(\clubsuit, \{10, A\}, (J, J, 2)) \mapsto \{A\clubsuit, 10\clubsuit, J\diamondsuit, J\heartsuit, 2\spadesuit\}.$$

(a) A single pair of the same rank (no 3-of-a-kind, 4-of-a-kind, or second pair).

(b) Three or more aces.

## Hint

(a) Specify the pair's rank and suits, plus three other ranks with one suit each. (b) Split into exactly three aces and all four aces, then use the Sum Rule.

## Solution

(a) A hand with a single pair is described by

- the rank $r \in R$ of the pair
- the two suits $P \in \binom{S}{2}$ of the pair
- an ordered triple $(r_1, r_2, r_3)$ of distinct ranks from $R \setminus \{r\}$, listed in increasing order
- a suit for each of the three remaining cards, an element of $S^3$

The map sends such a tuple to the hand
$$\{r\} \times P \cup \{r_1 s_1, r_2 s_2, r_3 s_3\}.$$
It is a bijection onto the single-pair hands, because the pair rank and the three other ranks are recoverable from the hand (the other three ranks are distinct and differ from $r$) and the increasing order fixes the tuple. The tuples with $r \notin \{r_1, r_2, r_3\}$ are easily counted as $\boxed{13 \cdot \binom{4}{2} \cdot \binom{12}{3} \cdot 4^3}$.

(b) A hand with three or more aces is either a hand with exactly three aces or a hand with all four aces, and these cases are disjoint. Describe

- a hand with exactly three aces by a triple $(A_3, \{r_1, r_2\}, (s_1, s_2))$ where $A_3 \in \binom{S}{3}$ is the set of ace suits, $\{r_1, r_2\}$ is a two-element subset of $R \setminus \{A\}$, and $(s_1, s_2) \in S^2$ gives the suits of the two non-ace cards (with $r_1 < r_2$)
- a hand with all four aces by a pair $(S_4, (r, s))$ where $S_4 = S$ is the full suit set and $(r, s) \in (R \setminus \{A\}) \times S$ is the kicker rank and suit

The union of these two product sets maps bijectively to the hands with at least three aces, since the number of aces is recovered from the hand. The count is
$$\binom{4}{3}\binom{12}{2}4^2 + 12 \cdot 4 = 4224 + 48 = \boxed{4272}.$$
