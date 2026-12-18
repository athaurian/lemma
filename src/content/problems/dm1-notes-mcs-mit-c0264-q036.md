---
id: "dm1-notes-mcs-mit-c0264-q036"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 36
question_label: "7.36"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 295-296 / book pp. 287-288)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 3.6
    source: md_01/refs/mcs_mit.pdf
    page: 79
    excerpt: Problem 3.6. Propositional logic comes up in digital circuit design using the convention that T corresponds to 1 and F to 0. A simple example is a 2-bit half-adder circuit. This circuit has 3 binary inputs, a1 ; a0 and b, and 3 binary outputs, c; s1 ; s0 . The 2-bit word a1 a0 gives the binary representation of an integer k between 0 and 3. The 3-bit word cs1 s0 gives the binary representation of k C b. The third output bit c is called the final carry bit. So if k and b were both 1, then the value of a1 a0 would be 01 and the value of the output cs1 s0 would 010, namely, the 3-bit binary representation of 1 C 1.

---

## Problem

Nim is a two-person game that starts with some piles of stones. A player's move consists of removing one or more stones from a single pile. The players alternate making moves, and whoever takes the last stone wins.

It turns out there is a winning strategy for one of the players that is easy to carry out but is not so obvious.

To explain the winning strategy, we need to think of a number in two ways: as a nonnegative integer and as the bit string equal to the binary representation of the number -- possibly with leading zeroes.

For example, the XOR of numbers $r, s, \dots$ is defined in terms of their binary representations: combine the corresponding bits of the binary representations of $r, s, \dots$ using XOR, and then interpret the resulting bit-string as a number. For example,
$$2 \text{ XOR } 7 \text{ XOR } 9 = 12$$
because, taking XOR's down the columns, we have
```
0  0  1  0   (binary rep of 2)
0  1  1  1   (binary rep of 7)
1  0  0  1   (binary rep of 9)
---------
1  1  0  0   (binary rep of 12)
```
This is the same as doing binary addition of the numbers, but throwing away the carries (see Problem 3.6).

The XOR of the numbers of stones in the piles is called their Nim sum. In this problem we will verify that if the Nim sum is not zero on a player's turn, then the player has a winning strategy. For example, if the game starts with five piles of equal size, then the first player has a winning strategy, but if the game starts with four equal-size piles, then the second player can force a win.

(a) Prove that if the Nim sum of the piles is zero, then any one move will leave a nonzero Nim sum.

(b) Prove that if there is a pile with more stones than the Nim sum of all the other piles, then there is a move that makes the Nim sum equal to zero.

(c) Prove that if the Nim sum is not zero, then one of the piles is bigger than the Nim sum of the all the other piles.
Hint: Notice that the largest pile may not be the one that is bigger than the Nim sum of the others; three piles of sizes 2,2,1 is an example.

(d) Conclude that if the game begins with a nonzero Nim sum, then the first player has a winning strategy.
Hint: Describe a preserved invariant that the first player can maintain.

(e) (Extra credit) Nim is sometimes played with winners and losers reversed, that is, the person who takes the last stone loses. This is called the misère version of the game. Use ideas from the winning strategy above for regular play to find one for misère play.

## Hint

(a) A move changes exactly one pile from $s$ to $s' < s$, and $s \ne s'$ implies $s \text{ XOR } s' \ne 0$. (b) Reduce the large pile to the XOR of the others. (c) Look at the highest bit of the Nim sum. (d) The invariant is "Nim sum zero after my move".

## Solution

Let $T$ be the Nim sum of all piles and, for a pile $s$, let $t$ be the XOR of all the other piles, so $T = s \text{ XOR } t$.

(a) A move replaces one pile $s$ by $s' < s$ and leaves the others unchanged. The new Nim sum is $T' = T \text{ XOR } s \text{ XOR } s'$. If $T = 0$, then $T' = s \text{ XOR } s' \ne 0$ because $s \ne s'$. So every move from a zero Nim sum leaves a nonzero one.

(b) Suppose $s > t$ for some pile $s$. Replace $s$ by $s' = t$ (remove $s - t > 0$ stones). The new Nim sum is $t \text{ XOR } t = 0$.

(c) Suppose $T \ne 0$ and let $k$ be the highest bit where $T$ has a $1$. Some pile $s$ has bit $k$ equal to $1$ (an odd number of piles have a $1$ there). For that pile, $t = s \text{ XOR } T$: above bit $k$ the numbers $s$ and $T$ agree bitwise (since $T$ has no 1 above $k$), at bit $k$ we have $s = 1$ and $T = 1$ so $t = 0$, hence $t < s$. So this pile is bigger than the XOR of the others.

(d) Winning strategy for the first player: after each move make the Nim sum zero. It can be done from any nonzero Nim sum by (b) and (c). By (a) the opponent must then leave a nonzero Nim sum. The all-zero position (Nim sum zero) is the end of the game, and by (a) the opponent can never reach it on their move, so the first player makes the last move and wins. The preserved invariant is "$T = 0$ after my move".

(e) Misère play: as long as some pile has at least 2 stones, play the ordinary strategy. When all piles have at most one stone, the player who takes the last stone loses, so the player to move wins exactly when the number of one-stone piles is even... more precisely, with $r$ piles of one stone, the player who must move loses if $r$ is odd (they take the last stone). So the strategy is: play the normal strategy until the move would leave only piles of size at most one; then leave an odd number of one-stone piles to the opponent if possible (which happens exactly when the ordinary strategy would leave an even number). This is the standard misère adjustment.
