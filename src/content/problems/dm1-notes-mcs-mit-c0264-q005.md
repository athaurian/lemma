---
id: "dm1-notes-mcs-mit-c0264-q005"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 5
question_label: "7.5"
points: null
language: "en"
topics:
  - "sets"
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 268 / book p. 260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Here is a simple recursive definition of the set $E$ of even integers:

Definition. Base case: $0 \in E$.
Constructor cases: If $n \in E$, then so are $n + 2$ and $-n$.

Provide similar simple recursive definitions of the following sets:

(a) The set $S := \{2^k 3^m 5^n \in \mathbb{N} \mid k, m, n \in \mathbb{N}\}$.

(b) The set $T := \{2^k 3^{2k+m} 5^{m+n} \in \mathbb{N} \mid k, m, n \in \mathbb{N}\}$.

(c) The set $L := \{(a, b) \in \mathbb{Z}^2 \mid (a - b) \text{ is a multiple of } 3\}$.

Let $L_0$ be the set defined by the recursive definition you gave for $L$ in the previous part. Now if you did it right, then $L_0 = L$, but maybe you made a mistake. So let's check that you got the definition right.

(d) Prove by structural induction on your definition of $L_0$ that
$$L_0 \subseteq L.$$

(e) Confirm that you got the definition right by proving that
$$L \subseteq L_0.$$

(f) (Optional) See if you can give an unambiguous recursive definition of $L$.

## Hint

For (a) and (b), start from $1$ and find the multipliers that preserve the printed shape of each element. For (c), start from $(0,0)$ and add moves that preserve $a - b \bmod 3$. For (e), write $a - b = 3q$ and build $(a,b)$ from $(0,0)$ by moving along the diagonal and then along the third-coordinate directions.

## Solution

(a) Base case: $1 \in S$ (take $k = m = n = 0$).
Constructor cases: If $x \in S$, then $2x$, $3x$, $5x \in S$.

(b) Observe that $2^k 3^{2k+m} 5^{m+n} = (2 \cdot 3^2)^k (3 \cdot 5)^m 5^n = 18^k 15^m 5^n$. So:
Base case: $1 \in T$.
Constructor cases: If $x \in T$, then $18x$, $15x$, $5x \in T$.
(Equivalently, in the shape of the definition of $E$: if $x \in T$ then $3x$, $18x$, $5x \in T$.)

(c) Base case: $(0,0) \in L_0$.
Constructor cases: If $(a,b) \in L_0$, then
$$(a+1, b+1),\quad (a+3,b),\quad (a,b+3),\quad (a-1,b-1),\quad (a-3,b),\quad (a,b-3) \in L_0.$$
(The last three handle negative coordinates.)

(d) We prove $P((a,b)) :\iff (a,b) \in L$ for all $(a,b) \in L_0$ by structural induction.
Base: $0 - 0 = 0 = 3 \cdot 0$.
Constructor: each move preserves $a - b \bmod 3$: $(a+1)-(b+1) = a-b$, $(a-1)-(b-1) = a-b$, $(a \pm 3) - b = (a-b) \pm 3$, $a - (b \pm 3) = (a-b) \mp 3$. Hence if $a-b$ is a multiple of $3$, so is the difference for every constructed pair.

(e) Let $(a,b) \in L$, so $a - b = 3q$ with $q \in \mathbb{Z}$.
- If $b \ge 0$ and $q \ge 0$: apply $(a+1,b+1)$ exactly $b$ times to $(0,0)$, reaching $(b,b)$, then apply $(a+3,b)$ exactly $q$ times, reaching $(b + 3q, b) = (a,b)$.
- If $b \ge 0$ and $q < 0$: reach $(b,b)$ as above, then apply $(a-3,b)$ exactly $-q$ times.
- If $b < 0$: apply $(a-1,b-1)$ exactly $-b$ times to $(0,0)$, reaching $(b,b)$, then proceed as in the two cases above.

(f) The definition in (c) is ambiguous: the generators commute, so for instance $(3,3)$ is derived from $(0,0)$ both by $(3,0) \to (3,3)$ and by $(0,3) \to (3,3)$. Since every element of $L$ has the unique normal form
$$(a,b) = (r + 3m,\ r + 3n), \qquad r \in \{0,1,2\},\ m, n \in \mathbb{Z},$$
one unambiguous definition generates the triples $(r,m,n)$ and then maps them to $L$:
- Base cases: $(0,0,0)$, $(1,0,0)$, $(2,0,0)$.
- Constructor cases: if $(r,m,0)$ with $m \ge 0$, then $(r,m+1,0)$ and $(r,-m-1,0)$. If $(r,m,n)$ with $n \ge 0$, then $(r,m,n+1)$ and $(r,m,-n-1)$.

Then $L = \{ (r + 3m, r + 3n) \mid (r,m,n) \text{ is generated above} \}$. Each triple has exactly one derivation: the first coordinate is built first, and the guards $m \ge 0$, $n \ge 0$ force the unique representation of each integer ($0 \to 1 \to \dots$, or $0 \to -1 \to -2 \to \dots$ via $-m-1$), while a nonzero second coordinate permanently disables further first-coordinate moves.
