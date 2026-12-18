---
id: "dm1-notes-mcs-mit-c0264-q019"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 19
question_label: "7.19"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 277-278 / book pp. 269-270)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: definition
    label: Definition 7.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 230
    excerpt: "Definition 7.2.1. Recursively define the set RecMatch of strings as follows: \x0F Base case: \x15 2 RecMatch. \x0F Constructor case: If s; t 2 RecMatch, then"
  - kind: problem
    label: Problem 6.28
    source: md_01/refs/mcs_mit.pdf
    page: 220
    excerpt: "Problem 6.28. A state machine has commuting transitions if for any states p; q; r .p ! q AND p ! r/ IMPLIES 9t: q ! t AND r ! t: The state machine is confluent if .p !\x03 q AND p !\x03 r/ IMPLIES 9t: q !\x03 t AND r !\x03 t: (a) Prove that if a state machine has commuting transitions, then it is confluent. Hint: By induction on the number of moves from p to q plus the number from p to r. (b) A final state of a state machine is one from which no transition is possible. Explain why, if a state machine is confluent, then at most one final state is reachable from the start state."

---

## Problem

Let $p$ be the string [ ]. A string of brackets is said to be erasable iff it can be reduced to the empty string by repeatedly erasing occurrences of $p$. For example, to erase the string
$$[[[]][]][]$$
start by erasing the three occurrences of $p$ to obtain
$$[[]].$$
Then erase the single occurrence of $p$ to obtain,
$$[].$$
which can now be erased to obtain the empty string $\lambda$.

On the other hand the string
$$
[]][[[[[]] \tag{7.57}
$$
is not erasable, because when we try to erase, we get stuck. Namely, start by erasing the two occurrences of $p$ in (7.57) to obtain
$$][[[[].$$
Then erase the one remaining occurrence of $p$ to obtain.
$$][[[].$$
At this point we are stuck with no remaining occurrences of $p$.$^{11}$

Let Erasable be the set of erasable strings of brackets. Let RecMatch be the recursive data type of strings of matched brackets given in Definition 7.2.1.

(a) Use structural induction to prove that
$$\text{RecMatch} \subseteq \text{Erasable}.$$

(b) Supply the missing parts (labeled by "(*)") of the following proof that
$$\text{Erasable} \subseteq \text{RecMatch}:$$

Proof. We prove by strong induction that every length $n$ string in Erasable is also in RecMatch. The induction hypothesis is
$$P(n) := \forall x \in \text{Erasable}: |x| = n \text{ IMPLIES } x \in \text{RecMatch}.$$

Base case:

(*) What is the base case? Prove that $P$ is true in this case.

Inductive step: To prove $P(n+1)$, suppose $|x| = n+1$ and $x \in \text{Erasable}$. We need to show that $x \in \text{RecMatch}$.

Let's say that a string $y$ is an erase of a string $z$ iff $y$ is the result of erasing a single occurrence of $p$ in $z$.

Since $x \in \text{Erasable}$ and has positive length, there must be an erase, $y \in \text{Erasable}$, of $x$. So $|y| = n-1 \ge 0$, and since $y \in \text{Erasable}$, we may assume by induction hypothesis that $y \in \text{RecMatch}$.

Now we argue by cases:

Case ($y$ is the empty string):

(*) Prove that $x \in \text{RecMatch}$ in this case.

Case ($y = [s]t$ for some strings $s, t \in \text{RecMatch}$): Now we argue by subcases.

- Subcase($x = py$):
  (*) Prove that $x \in \text{RecMatch}$ in this subcase.
- Subcase ($x$ is of the form $[s']t$ where $s$ is an erase of $s'$):
  Since $s \in \text{RecMatch}$, it is erasable by part (b), which implies that $s' \in \text{Erasable}$. But $|s'| < |x|$, so by induction hypothesis, we may assume that $s' \in \text{RecMatch}$. This shows that $x$ is the result of the constructor step of RecMatch, and therefore $x \in \text{RecMatch}$.
- Subcase ($x$ is of the form $[s]t'$ where $t$ is an erase of $t'$):
  (*) Prove that $x \in \text{RecMatch}$ in this subcase.

(*) Explain why the above cases are sufficient.

This completes the proof by strong induction on $n$, so we conclude that $P(n)$ holds for all $n \in \mathbb{N}$. Therefore $x \in \text{RecMatch}$ for every string $x \in \text{Erasable}$. That is, $\text{Erasable} \subseteq \text{RecMatch}$. Combined with part (a), we conclude that
$$\text{Erasable} = \text{RecMatch}. \qquad \blacksquare$$

$^{11}$ Notice that there are many ways to erase a string, depending on when and which occurrences of $p$ are chosen to be erased. It turns out that given any initial string, the final string reached after performing all possible erasures will be the same, no matter how erasures are performed. We take this for granted here, although it is not altogether obvious. (See Problem 6.28 for a proof).

## Hint

(a) Induct on the RecMatch definition. A string $[u]v$ with $u, v$ erasable can be erased by first clearing $u$, then erasing the resulting $[]$, then clearing $v$. (b) For the base case use $n = 0$ and $x = \lambda$. Each missing subcase follows from the RecMatch constructor, and the case split covers where the erased occurrence of $p$ sits relative to the parse $y = [s]t$.

## Solution

Recall Definition 7.2.1: $\lambda \in \text{RecMatch}$, and $[s]t \in \text{RecMatch}$ whenever $s, t \in \text{RecMatch}$.

(a) Structural induction on $s \in \text{RecMatch}$.

Base case: $s = \lambda$ is already the empty string, so it is erasable.

Constructor case: $s = [u]v$ with $u, v \in \text{RecMatch}$, both erasable by the induction hypothesis. To erase $s$: erase $u$ completely (staying inside the brackets), leaving $[]v$; erase the occurrence $[]$, leaving $v$; erase $v$ completely. Hence $s \in \text{Erasable}$.

(b) Base case: $n = 0$. If $x \in \text{Erasable}$ and $|x| = 0$, then $x = \lambda \in \text{RecMatch}$, so $P(0)$ holds.

Case ($y$ is the empty string): $x$ is obtained from $y = \lambda$ by inserting one occurrence of $p = []$, so $x = [] = [\lambda]\lambda \in \text{RecMatch}$ by the constructor case with $s = t = \lambda$.

Subcase ($x = py$): $x = []y = [\lambda]y$, and $y \in \text{RecMatch}$, so $x \in \text{RecMatch}$ by the constructor case.

Subcase ($x = [s]t'$ where $t$ is an erase of $t'$): $|t'| < |x|$ and $t' \in \text{Erasable}$ (erasing one occurrence from $t'$ gave $t$), so by the induction hypothesis $t' \in \text{RecMatch}$. Then $x = [s]t'$ with $s, t' \in \text{RecMatch}$, so $x \in \text{RecMatch}$ by the constructor case.

Why the cases are sufficient: $y \in \text{RecMatch}$ is either $\lambda$ or of the form $[s]t$ with $s, t \in \text{RecMatch}$, by Definition 7.2.1. In the second case $x$ is obtained from $y$ by inserting one occurrence of $p$ somewhere into the string $[s]t$. If the insertion is before the leading $[$, then $x = py$. If it is inside the component $s$, then $x = [s']t$ where $s$ is an erase of $s'$. If it is inside $t$, then $x = [s]t'$ where $t$ is an erase of $t'$. (An insertion between $s$ and the closing bracket still parses as $[s']t$ with $s' = s[]$, of which $s$ is an erase.) These are all possibilities, so the cases cover every $x$.
