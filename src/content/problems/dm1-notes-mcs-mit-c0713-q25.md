---
id: "dm1-notes-mcs-mit-c0713-q25"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "other"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 49
question_label: "Problem 15.49"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 724-725 / book pp. 716-717)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "Suit symbols printed with the cards could not be recovered from the text layer and are marked ILLEGIBLE."
references:
  - kind: section
    label: Section 15.8.6
    source: md_01/refs/mcs_mit.pdf

---

## Problem

Problem 15.49.

Section 15.8.6 explained why it is not possible to perform a four-card variant of the hidden-card magic trick with one card hidden. But the Magician and her Assistant are determined to find a way to make a trick like this work. They decide to change the rules slightly: instead of the Assistant lining up the three unhidden cards for the Magician to see, he will line up all four cards with one card face down and the other three visible. We'll call this the face-down four-card trick.

For example, suppose the audience members had selected the cards 9, 10, A, 5 [ILLEGIBLE: mcs_mit.pdf, page 724 - suit symbols of the selected cards]. Then the Assistant could choose to arrange the 4 cards in any order so long as one is face down and the others are visible. Two possibilities are:

$$A\;?\;10\;5 \qquad ?\;5\;9\;10$$

[ILLEGIBLE: mcs_mit.pdf, page 724 - suit symbols in the two displayed lineups]

(a) Explain how to model this face-down four-card trick as a matching problem, and show that there must be a bipartite matching which theoretically will allow the Magician and Assistant to perform the trick.

(b) There is actually a simple way to perform the face-down four-card trick.$^{10}$

Case 1. there are two cards with the same suit: Say there are two [ILLEGIBLE: mcs_mit.pdf, page 724 - suit symbol] cards. The Assistant proceeds as in the original card trick: he puts one of the [ILLEGIBLE: mcs_mit.pdf, page 724 - suit symbol] cards face up as the first card. He will place the second [ILLEGIBLE: mcs_mit.pdf, page 724 - suit symbol] card face down. He then uses a permutation of the face down card and the remaining two face up cards to code the offset of the face down card from the first card.

Case 2. all four cards have different suits: Assign numbers 0, 1, 2, 3 to the four suits in some agreed upon way. The Assistant computes $s$ the sum modulo 4 of the ranks of the four cards, and chooses the card with suit $s$ to be placed face down as the first card. He then uses a permutation of the remaining three face-up cards to code the rank of the face down card.

Explain how in Case 2. the Magician can determine the face down card from the cards the Assistant shows her.

(c) Explain how any method for performing the face-down four-card trick can be adapted to perform the regular (5-card hand, show 4 cards) with a 52-card deck consisting of the usual 52 cards along with a 53rd card called the joker.

$^{10}$ This elegant method was devised in Fall '09 by student Katie E Everett.

## Hint

For (a) compare hands with messages and apply Hall's theorem using degrees. For (b) the hidden suit is the one not shown, which gives the hidden rank modulo 4, and the 6 orderings of the three shown cards distinguish the at most 4 candidates. For (c) verify the 53-card hand/message graph satisfies Hall's condition.

## Solution

(a) A 4-card hand has 96 possible messages: choose which card is face down (4), the order of the other three (3!), and the position of the face-down card (4). A message consists of an ordered triple of visible cards together with a face-down position, so there are $4\cdot 52\cdot 51\cdot 50 = 530{,}400$ messages, each compatible with $52-3 = 49$ hands. Form the bipartite graph between the $\binom{52}{4} = 270{,}725$ hands and the messages. For any set $S$ of hands, the $96|S|$ edges leaving $S$ end in $N(S)$, and each message of $N(S)$ is incident to at most 49 of them, so $96|S| \le 49|N(S)|$ and $|N(S)| \ge \frac{96}{49}|S| > |S|$. Hall's Theorem gives a matching covering every hand, so the Assistant can assign each hand its own message and the Magician can decode it.

(b) In Case 2 the four suits are all different, so the Magician sees three different suits and knows that the hidden card has the fourth suit, which is $s$. He also sees the ranks of the three visible cards, so he can compute their sum modulo 4, and the hidden rank $r$ satisfies

$$s \equiv r + \text{(sum of visible ranks)} \pmod 4.$$

This determines $r$ modulo 4. Among the 13 ranks $0,1,\ldots,12$ at most 4 have a given residue modulo 4, and the $3! = 6$ orderings of the three visible cards suffice to tell the Magician which of these at most 4 candidates is the actual rank. The Assistant chooses the ordering that encodes the true rank, so the Magician recovers both the suit $s$ and the rank, hence the face-down card.

(c) The regular 5-card trick with a 53-card deck works by the same matching argument. A hand has $5\cdot 4! = 120$ messages (hide one card and order the other four), and an ordered 4-tuple of distinct cards is compatible with $53-4 = 49$ hands. Since $\binom{53}{5} = 2{,}869{,}685$ and $P(53,4) = 7{,}027{,}800$, the graph is large enough, and for any set $S$ of hands, $120|S| \le 49|N(S)|$ gives $|N(S)| \ge \frac{120}{49}|S| > |S|$. Hall's Theorem yields a matching covering every hand, so the Assistant can encode any hand in 4 ordered cards. The face-down method supplies the matching (equivalently, a decoder) for the 52-card subcase, and the joker is simply one more card in the message alphabet, so the method extends.
