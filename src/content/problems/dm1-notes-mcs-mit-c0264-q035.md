---
id: "dm1-notes-mcs-mit-c0264-q035"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 35
question_label: "7.35"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 294-295 / book pp. 286-287)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: lemma
    label: Lemma 7.5.2
    source: md_01/refs/mcs_mit.pdf
    page: 243
    excerpt: 'Lemma 7.5.2. Every play of a game G 2 WinLoseGm has an outcome. Proof. We prove Lemma 7.5.2 by structural induction, using the statement of the Lemma as the induction hypothesis. Base case: (G D P1Win). There is only one play of G, namely the length one play hP1Wini, whose outcome is a win for player-1. Base case: (G D P2Win). Likewise with the outcome being a win for player-2. Constructor case: (G is a nonempty set of WinLoseGm’s). A play of G by definition consists G followed by a play PM for some M 2 G. By structural induction, PM must be a sequence of some finite length n that ends with an outcome. So this play of G is a length n C 1 sequence that finishes with the same outcome.'

---

## Problem

We're going to characterize a large category of games as a recursive data type and then prove, by structural induction, a fundamental theorem about game strategies.

We are interested in two person games of perfect information that end with a numerical score. Chess and Checkers would count as value games using the values $1; -1; 0$ for a win, loss or draw for the first player. The game of Go really does end with a score based on the number of white and black stones that remain at the end.

Here's the formal definition:

Definition. Let $V$ be a nonempty set of real numbers. The class $VG$ of $V$-valued two-person deterministic games of perfect information is defined recursively as follows:

Base case: A value $v \in V$ is a VG known as a payoff.

Constructor case: If $G$ is a nonempty set of VG's, then $G$ is a VG. Each game $M \in G$ is called a possible first move of $G$.

A strategy for a player is a rule that tells the player which move to make whenever it is their turn. That is, a strategy is a function $s$ from games to games with the property that $s(G) \in G$ for all games $G$. Given which player has the first move, a pair of strategies for the two players determines exactly which moves the players will choose. So the strategies determine a unique play of the game and a unique payoff.$^{13}$

The max-player wants a strategy that guarantees as high a payoff as possible, and the min-player wants a strategy that guarantees as low a payoff as possible.

The Fundamental Theorem for deterministic games of perfect information says that in any game, each player has an optimal strategy, and these strategies lead to the same payoff. More precisely,

Theorem (Fundamental Theorem for VG's). Let $V$ be a finite set of real numbers and $G$ be a $V$-valued VG. Then there is a value $v \in V$, called a max-value $\max G$ for $G$, such that if the max-player moves first,

- the max-player has a strategy that will finish with a payoff of at least $\max G$, no matter what strategy the min-player uses, and
- the min-player has a strategy that will finish with a payoff of at most $\max G$, no matter what strategy the max-player uses.

It's worth a moment for the reader to observe that the definition of $\max G$ implies that if there is one for $G$, it is unique. So if the max-player has the first move, the Fundamental Theorem means that there's no point in playing the game: the min-player may just as well pay the max-value to the max-player.

(a) Prove the Fundamental Theorem for VG's.
Hint: VG's are a recursively defined data type, so the basic method for proving that all VG's have some property is structural induction on the definition of VG. Since the min-player moves first in whichever game the max-player picks for their first move, the induction hypothesis will need to cover that case as well.

(b) (OPTIONAL). State some reasonable generalization of the Fundamental Theorem to games with an infinite set $V$ of possible payoffs.

$^{13}$ We take for granted the fact that no VG has an infinite play. The proof of this by structural induction is essentially the same as that for win-lose games given in Lemma 7.5.2.

## Hint

Prove both player-to-move values at once: $\max G$ for the max-player to move and $\min G$ for the min-player to move, with $\max v = \min v = v$ for a payoff. For a compound game $\max G = \max_{M \in G} \min M$ and $\min G = \min_{M \in G} \max M$.

## Solution

(a) For every VG $G$ prove the conjunction of:
- $\mathrm{Max}(G)$: if the max-player moves first, there is a value $\max G \in V$ such that the max-player can guarantee at least $\max G$ and the min-player can guarantee at most $\max G$;
- $\mathrm{Min}(G)$: if the min-player moves first, there is a value $\min G \in V$ such that the min-player can guarantee at most $\min G$ and the max-player can guarantee at least $\min G$.

Base case, $G = v$ a payoff: set $\max v = \min v = v$; the game is over and the payoff is $v$.

Constructor case, $G$ is a nonempty set of games. For each $M \in G$ the induction hypotheses $\mathrm{Max}(M)$ and $\mathrm{Min}(M)$ hold. Define
$$\max G := \max_{M \in G} \min M, \qquad \min G := \min_{M \in G} \max M,$$
which exist since $V$ is finite (and $G$ is finite by the well-foundedness of VG).

To prove $\mathrm{Max}(G)$: the max-player moves first and chooses a game $M^{*} \in G$ with $\min M^{*} = \max G$. Then it is the min-player's turn in $M^{*}$, and by $\mathrm{Min}(M^{*})$ the max-player can guarantee at least $\min M^{*} = \max G$ whatever the min-player does. Conversely, whatever $M \in G$ the max-player chooses, the min-player moving first in $M$ can guarantee a payoff of at most $\min M \le \max G$ by $\mathrm{Min}(M)$. The proof of $\mathrm{Min}(G)$ is symmetric, using $\mathrm{Max}(M)$ for each $M \in G$: the min-player picks $M$ with $\max M = \min G$ and then the max-player moving first can guarantee at most $\max M = \min G$, while for every $M$ the max-player can guarantee at least $\max M \ge \min G$.

By structural induction both hold for all VG's, which is the Fundamental Theorem.

(b) If $V \subseteq \mathbb{R}$ is infinite but bounded, the same definitions work with $\sup$ and $\inf$ in place of $\max$ and $\min$, provided $G$ is finite at each node: the values $\max G = \sup_{M} \min M$ and $\min G = \inf_M \max M$ are then real numbers, but they need not be attained, so the optimal strategies may only guarantee $\epsilon$-optimal payoffs rather than the value itself. If $V$ is unbounded, the sup and inf may be $\pm\infty$ and the statement becomes a min-max theorem for extended-real values.
