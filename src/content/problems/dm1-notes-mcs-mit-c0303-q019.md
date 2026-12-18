---
id: "dm1-notes-mcs-mit-c0303-q019"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 8: Infinite Sets"
paper_slug: "mcs-2018-ch8"
question_number: 19
question_label: "8.19"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 331 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In this problem you will prove a fact that may surprise you—or make you even more convinced that set theory is nonsense: the half-open unit interval is actually the "same size" as the nonnegative quadrant of the real plane![^10] Namely, there is a bijection from $(0,1]$ to $[0,1) \times [0,1)$.

(a) Describe a bijection from $(0,1]$ to $[0,1)$. Hint: $1/x$ almost works.

(b) An infinite sequence of the decimal digits $\{0, 1, \ldots, 9\}$ will be called long if it does not end with all 0's. An equivalent way to say this is that a long sequence is one that has infinitely many occurrences of nonzero digits. Let $L$ be the set of all such long sequences. Describe a bijection from $L$ to the half-open real interval $(0,1]$. Hint: Put a decimal point at the beginning of the sequence.

(c) Describe a surjective function from $L$ to $L^2$ that involves alternating digits from two long sequences. Hint: The surjection need not be total.

(d) Prove the following lemma and use it to conclude that there is a bijection from $L^2$ to $(0,1]^2$.

> Lemma. Let $A$ and $B$ be nonempty sets. If there is a bijection from $A$ to $B$, then there is also a bijection from $A \times A$ to $B \times B$.

(e) Conclude from the previous parts that there is a surjection from $(0,1]$ to $(0,1]^2$. Then appeal to the Schröder-Bernstein Theorem to show that there is actually a bijection from $(0,1]$ to $(0,1]^2$.

(f) Complete the proof that there is a bijection from $(0,1]$ to $[0,1)^2$.

[^10]: The half-open unit interval $(0,1]$ is $\{r \in \mathbb{R} \mid 0 < r \le 1\}$. Similarly, $[0,1) := \{r \in \mathbb{R} \mid r \ge 0\}$.

## Hint

For (b), every real has exactly one decimal expansion that does not end in all 0's. For (c), split a sequence into its even and odd positions. For (e), use $x \mapsto x$ as the projection $(0,1]^2 \to (0,1]$ and the Schröder-Bernstein Theorem.

## Solution

(a) The map $x \mapsto 1 - x$ is a bijection $(0,1] \to [0,1)$, with inverse $y \mapsto 1 - y$. The hint points at $1/x$, which is a bijection $(0,1] \to [1,\infty)$: composing with $t \mapsto (t-1)/t$ returns $x \mapsto 1-x$.

(b) Map the long sequence $d_0 d_1 d_2 \cdots$ to the real number with decimal expansion $0.d_0 d_1 d_2 \cdots$. The value lies in $(0,1]$ because the sequence does not end in all 0's.

This map is injective. Two decimal expansions denote the same real only when one ends in all 9's and the other in all 0's, and a long sequence never ends in all 0's, so two long sequences cannot collide.

It is surjective. Every $x \in (0,1]$ has a decimal expansion that does not end in all 0's: when $x$ has two expansions, one ends in 9's, and $x = 1$ can be written $0.999\ldots$. That expansion is long. So the map is a bijection $L \to (0,1]$.

(c) Define $F(d)$ for $d = d_0 d_1 d_2 \cdots$ by
$$F(d) := (d_0 d_2 d_4 \cdots, d_1 d_3 d_5 \cdots),$$
whenever both subsequences are long, and leave $F$ undefined otherwise.

$F$ is surjective onto $L^2$. Given two long sequences $e = e_0 e_1 \cdots$ and $o = o_0 o_1 \cdots$, interleave them: $d_{2n} := e_n$ and $d_{2n+1} := o_n$. The interleaved sequence $d$ is long because $e$ has infinitely many nonzero digits, all appearing in $d$, and $F(d) = (e, o)$.

(d) If $\varphi: A \to B$ is a bijection, define
$$\varphi \times \varphi: A \times A \to B \times B, \qquad (a, a') \mapsto (\varphi(a), \varphi(a')).$$
It is injective because $\varphi$ is injective, and surjective because $\varphi$ is surjective. So it is a bijection $A \times A \to B \times B$.

Part (b) supplies a bijection $L \to (0,1]$, so part (d) supplies a bijection $L^2 \to (0,1]^2$.

(e) Compose the maps of the previous parts:
$$(0,1] \xrightarrow{\text{bij}} L \xrightarrow{\text{surj}} L^2 \xrightarrow{\text{bij}} (0,1]^2.$$
The middle map is partial, but a partial function with nonempty codomain extends to a total function with the same range, as noted in the proof of Theorem 8.1.12. The composition is therefore a total surjection $(0,1] \mathrel{\text{surj}} (0,1]^2$.

The projection $(x,y) \mapsto x$ is a total surjection $(0,1]^2 \mathrel{\text{surj}} (0,1]$. Schröder-Bernstein (Theorem 8.1.4, in the surjection form) gives $(0,1] \mathrel{\text{bij}} (0,1]^2$.

(f) Part (a) gives $(0,1] \mathrel{\text{bij}} [0,1)$, hence $[0,1)^2 \mathrel{\text{bij}} (0,1]^2$ by the lemma in part (d). Part (e) gives $(0,1]^2 \mathrel{\text{bij}} (0,1]$. Composing gives $[0,1)^2 \mathrel{\text{bij}} (0,1]$, which is the desired bijection.
