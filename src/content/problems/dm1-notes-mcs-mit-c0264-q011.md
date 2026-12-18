---
id: "dm1-notes-mcs-mit-c0264-q011"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 11
question_label: "7.11"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 272 / book p. 264)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The set RBT of Red-Black Trees is defined recursively as follows:

Base cases:

- $\langle\text{red}\rangle \in \text{RBT}$, and
- $\langle\text{black}\rangle \in \text{RBT}$.

Constructor cases: $A, B$ are RBT's, then

- if $A, B$ start with black, then $\langle\text{red}, A, B\rangle$ is an RBT.
- if $A, B$ start with red, then $\langle\text{black}, A, B\rangle$ is an RBT.

For any RBT $T$, let

- $r_T$ be the number of red labels in $T$,
- $b_T$ be the number of black labels in $T$, and
- $n_T := r_T + b_T$ be the total number of labels in $T$.

Prove that
$$
\text{If } T \text{ starts with a red label, then } \frac{n_T}{3} \le r_T \le \frac{2n_T + 1}{3}. \tag{7.54}
$$
Hint:
$$
n/3 \le r \quad \text{IFF} \quad (2/3)n \ge n - r
$$

## Hint

Prove a stronger statement for both colors at once: a red-rooted tree satisfies $n/3 \le r \le (2n+1)/3$, and a black-rooted tree satisfies $(n-1)/3 \le r \le 2n/3$. Induct structurally on the definition of RBT.

## Solution

Prove the conjunction of two predicates:
- $R(T)$: if $T$ starts with red, then $\frac{n_T}{3} \le r_T \le \frac{2n_T+1}{3}$.
- $B(T)$: if $T$ starts with black, then $\frac{n_T-1}{3} \le r_T \le \frac{2n_T}{3}$.

Base cases: for $T = \langle\text{red}\rangle$, $n_T = r_T = 1$, and $\frac13 \le 1 \le 1$. For $T = \langle\text{black}\rangle$, $n_T = 1$, $r_T = 0$, and $0 \le 0 \le \frac23$.

Constructor cases:
- $T = \langle\text{red}, A, B\rangle$ with $A, B$ black-rooted. Then $n_T = n_A + n_B + 1$ and $r_T = r_A + r_B$. By $B(A)$, $B(B)$,
$$r_T \ge \frac{n_A-1}{3} + \frac{n_B-1}{3} = \frac{n_T-3}{3},$$
and since the root is red, $r_T \ge 1 + \frac{n_T-3}{3} = \frac{n_T}{3}$. For the upper bound,
$$r_T \le \frac{2n_A}{3} + \frac{2n_B}{3} = \frac{2n_T-2}{3} \le \frac{2n_T+1}{3}.$$
- $T = \langle\text{black}, A, B\rangle$ with $A, B$ red-rooted. Then $n_T = n_A + n_B + 1$ and $r_T = r_A + r_B$. By $R(A), R(B)$,
$$r_T \ge \frac{n_A}{3} + \frac{n_B}{3} = \frac{n_T-1}{3}, \qquad r_T \le \frac{2n_A+1}{3} + \frac{2n_B+1}{3} = \frac{2n_T}{3}.$$

Every RBT starts with red or black, so by structural induction (7.54) holds for every red-rooted RBT.
