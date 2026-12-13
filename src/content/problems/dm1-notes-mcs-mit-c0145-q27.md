---
id: "dm1-notes-mcs-mit-c0145-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 27
question_label: "5.27"
points: null
language: "en"
topics:
  - "strong-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 177)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 5.2.1
    source: md_01/refs/mcs_mit.pdf
    page: 159
    excerpt: Theorem 5.2.1. Every way of unstacking n blocks gives a score of n.n points.

---

## Problem

**Problem 5.27.** Define the potential $p(S)$ of a stack of blocks $S$ to be $k(k-1)/2$ where $k$ is the number of blocks in $S$. Define the potential $p(A)$ of a set of stacks $A$ to be the sum of the potentials of the stacks in $A$.

Generalize Theorem 5.2.1 about scores in the stacking game to show that for any set of stacks $A$ if a sequence of moves starting with $A$ leads to another set of stacks $B$ then $p(A) \ge p(B)$, and the score for this sequence of moves is $p(A) - p(B)$.

Hint: Try induction on the number of moves to get from $A$ to $B$.

## Hint

One move on a stack of height $a+b$ lowers its potential by exactly $ab$, the points scored.

## Solution

First observe the effect of one move. If a stack of $a+b$ blocks is split into stacks of $a$ and $b$ blocks, the potential of that stack changes from $(a+b)(a+b-1)/2$ to $a(a-1)/2 + b(b-1)/2$, and

$$\frac{(a+b)(a+b-1)}{2} - \frac{a(a-1)}{2} - \frac{b(b-1)}{2} = \frac{2ab}{2} = ab,$$

which is exactly the score of the move.

Now prove by induction on the number of moves $t$ that a sequence of $t$ moves from $A$ to $B$ has score $p(A) - p(B)$, and moreover $p(A) \ge p(B)$.

**Base case** ($t = 0$). Then $A = B$, $p(A) - p(B) = 0$, which is the (empty) score.

**Inductive step.** Assume the claim for every sequence of $t$ moves. Take a sequence of $t+1$ moves from $A$ to $B$ and let $A'$ be the set of stacks after the first move. The first move scores $p(A) - p(A')$ by the observation above. The remaining $t$ moves go from $A'$ to $B$, so by induction their score is $p(A') - p(B)$ and $p(A') \ge p(B)$. The total score is

$$(p(A) - p(A')) + (p(A') - p(B)) = p(A) - p(B),$$

and $p(A) - p(B) \ge 0$ because it is a total score, so $p(A) \ge p(B)$. $\square$
