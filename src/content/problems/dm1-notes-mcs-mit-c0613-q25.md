---
id: "dm1-notes-mcs-mit-c0613-q25"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 25
question_label: "14.25"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 655)"
has_diagram: false
---

## Problem

Indicate which of the following holds for each pair of functions $(f(n), g(n))$ in the table below. Assume $k \ge 1$, $\epsilon > 0$, and $c > 1$ are constants. Pick the four table entries you consider to be the most challenging or interesting and justify your answers to these.

| $f(n)$ | $g(n)$ | $f=O(g)$ | $f=o(g)$ | $g=O(f)$ | $g=o(f)$ | $f=\Theta(g)$ | $f \sim g$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $2^n$ | $2^{n/2}$ | | | | | | |
| $\sqrt{n}$ | $n^{\sin(n\pi/2)}$ | | | | | | |
| $\log(n!)$ | $\log(n^n)$ | | | | | | |
| $n^k$ | $c^n$ | | | | | | |
| $\log^k n$ | $n^{\epsilon}$ | | | | | | |

## Hint

For each row compare the ratio $f(n)/g(n)$ with 1 and with 0: $f=O(g)$ means the ratio is bounded, $f=o(g)$ means it tends to 0, and $f \sim g$ means it tends to 1.

## Solution

The table entries (columns in order $f=O(g)$, $f=o(g)$, $g=O(f)$, $g=o(f)$, $f=\Theta(g)$, $f \sim g$):

1. $(2^n, 2^{n/2})$: no, no, yes, yes, no, no.
2. $(\sqrt n, n^{\sin(n\pi/2)})$: no, no, yes, no, no, no.
3. $(\log n!, \log n^n)$: yes, no, yes, no, yes, yes.
4. $(n^k, c^n)$: yes, yes, no, no, no, no.
5. $(\log^k n, n^\epsilon)$: yes, yes, no, no, no, no.

Justifications for four entries:

- $(2^n, 2^{n/2})$, the $g=o(f)$ entry: $\dfrac{2^n}{2^{n/2}} = 2^{n/2}\to\infty$, so $g=o(f)$ (and $f$ is not $O(g)$).
- $(\sqrt n, n^{\sin(n\pi/2)})$, the $g=O(f)$ entry, which is the subtlest: $g(n)/f(n) = n^{\sin(n\pi/2)-1/2}$ oscillates among $n^{-3/2}$, $n^{-1/2}$, $n^{1/2}$, all bounded, so $g=O(f)$. It is not $g=o(f)$ because along $n \equiv 1 \pmod 4$ the exponent is $1/2$ and the ratio is $\sqrt n \to \infty$.
- $(\log n!, \log n^n)$, the $f \sim g$ entry: $\log(n!) = n\log n - n + O(\log n)$ by Stirling, and $\log(n^n)=n\log n$, so the ratio is $1 - 1/\log n + O(\log n/n\log n) \to 1$.
- $(n^k, c^n)$, the $f=o(g)$ entry: $\dfrac{n^k}{c^n}\to 0$ for $c>1$, since an exponential with base $c>1$ beats every polynomial.
