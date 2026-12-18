---
id: "dm1-notes-mcs-mit-c0713-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 42
question_label: "Problem 15.42"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q18.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 722 / book p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.42.

(a) Show that the Magician could not pull off the trick with a deck larger than 124 cards.

Hint: Compare the number of 5-card hands in an $n$-card deck with the number of 4-card sequences.

(b) Show that, in principle, the Magician could pull off the Card Trick with a deck of 124 cards.

Hint: Hall's Theorem and degree-constrained (12.5.5) graphs.

## Hint

In the 5-card trick the Assistant's message is an ordered sequence of 4 cards. A necessary condition is that there are at least as many such messages as 5-card hands. For (b) build a bipartite graph between hands and messages and check that it is regular.

## Solution

(a) The Magician sees only the Assistant's message, which is an ordered sequence of 4 distinct cards, so there are $P(n,4) = n(n-1)(n-2)(n-3)$ possible messages from an $n$-card deck. There are $\binom{n}{5}$ possible 5-card hands. If $\binom{n}{5} > P(n,4)$, two different hands share a message and the Magician cannot always determine the hand. Now

$$\frac{\binom{n}{5}}{P(n,4)} = \frac{n(n-1)(n-2)(n-3)(n-4)/120}{n(n-1)(n-2)(n-3)} = \frac{n-4}{120},$$

which exceeds 1 exactly when $n > 124$. So no trick is possible for a deck larger than 124 cards.

(b) Let $n = 124$ and form a bipartite graph with the 5-card hands on one side and the ordered 4-card sequences on the other, joining a hand to a sequence when the Assistant could display that sequence for that hand. Then

$$\binom{124}{5} = \frac{124!}{5!\,119!} = \frac{124!}{120!} = P(124,4),$$

so the two sides have the same size. Each hand is joined to $5\cdot 4! = 120$ messages (hide one of the 5 cards, order the other four), and each message is joined to the $124-4 = 120$ hands obtained by adding any fifth card. So the graph is 120-regular on both sides. A $k$-regular bipartite graph with $k\ge 1$ satisfies Hall's condition. For a set $S$ of hands, the $120|S|$ edges leaving $S$ all end in $N(S)$ and each vertex of $N(S)$ receives at most 120 of them, so $|N(S)| \ge |S|$. By Hall's Theorem there is a perfect matching, which assigns to every hand its own message. The Magician and Assistant agree on this matching: the Assistant sends the unique message matched to their hand, and the Magician looks up the unique hand matched to the message and announces the fifth card.
