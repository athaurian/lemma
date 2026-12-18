---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q84"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 84
question_label: "2.5 #36"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q82
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q83
has_diagram: false
---

## Problem

Show that there is a one-to-one correspondence from the set of subsets of the positive integers to the set real numbers between 0 and 1. Use this result and Exercises 34 and 35 to conclude that $\aleph_0 < |\mathcal{P}(\mathbb{Z}^+)| = |\mathbb{R}|$. [Hint: Look at the first part of the hint for Exercise 35.]

## Hint

Encode a subset $S$ by its characteristic bit string and read it as a binary expansion. The binary map is onto $[0,1]$ but not quite one-to-one, so use ternary digits $0/2$ for one injection, decimal expansions for the other, and the Schröder-Bernstein theorem.

## Solution

Let $S \subseteq \mathbb{Z}^+$ and let $b_i = 1$ if $i \in S$, $0$ otherwise. Reading $0.b_1b_2\dots$ as a binary expansion gives a map $\phi: \mathcal{P}(\mathbb{Z}^+) \to [0,1]$ which is onto (every $x \in [0,1]$ has a binary expansion) but not one-to-one, since $0.1000\dots = 0.0111\dots$ in binary.

To get a genuine one-to-one correspondence, use Schröder-Bernstein.

- Injection $\mathcal{P}(\mathbb{Z}^+) \to [0,1]$: map $S$ to the ternary number $0.t_1t_2\dots$ with $t_i = 2$ if $i \in S$ and $t_i = 0$ otherwise. Digits 0 and 2 never create the $0.222\dots = 1.000\dots$ ambiguity (there is no digit 1 used), so distinct subsets give distinct reals in the Cantor set.
- Injection $[0,1] \to \mathcal{P}(\mathbb{Z}^+)$: write $x$ in its unique decimal expansion that does not end in an infinite string of 9s. Encode the digit sequence $d_1d_2\dots$ as the subset of pairs $\{(i, d_i)\}$, then enumerate the countably many pairs by a pairing function (Exercise 31) to obtain a subset of $\mathbb{Z}^+$. Distinct reals have distinct expansions under this convention, so the map is one-to-one.

By the Schröder-Bernstein theorem, $|\mathcal{P}(\mathbb{Z}^+)| = |[0,1]|$. By Exercises 33 and 34, $|[0,1]| = |(0,1)| = |\mathbb{R}|$, so $|\mathcal{P}(\mathbb{Z}^+)| = |\mathbb{R}|$. Exercise 35 shows there is no one-to-one correspondence between $\mathbb{Z}^+$ and $\mathcal{P}(\mathbb{Z}^+)$, so $\aleph_0 \ne |\mathcal{P}(\mathbb{Z}^+)|$. Since $n \mapsto \{n\}$ injects $\mathbb{Z}^+$ into $\mathcal{P}(\mathbb{Z}^+)$, we have $\aleph_0 \le |\mathcal{P}(\mathbb{Z}^+)|$, and therefore $\aleph_0 < |\mathcal{P}(\mathbb{Z}^+)| = |\mathbb{R}|$.
