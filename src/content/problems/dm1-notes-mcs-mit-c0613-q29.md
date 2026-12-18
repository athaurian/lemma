---
id: "dm1-notes-mcs-mit-c0613-q29"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 29
question_label: "14.29"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 657)"
has_diagram: false
---

## Problem

(a) Either prove or disprove each of the following statements.

- $n! = O((n+1)!)$
- $(n+1)! = O(n!)$
- $n! = \Theta((n+1)!)$
- $n! = o((n+1)!)$
- $(n+1)! = o(n!)$

(b) Show that $\left(\dfrac{n}{3}\right)^{n+e} = o(n!)$.

## Hint

Use $(n+1)! = (n+1)\,n!$. For (b) apply Stirling's formula to $n!$ and compare the exponential growth rates $\left(\frac e3\right)^n$.

## Solution

(a) Since $(n+1)! = (n+1)\,n!$, the ratio $\dfrac{n!}{(n+1)!} = \dfrac{1}{n+1}$ tends to 0 and the reciprocal $n+1$ tends to $\infty$.

- $n! = O((n+1)!)$: true, even $n! = o((n+1)!)$.
- $(n+1)! = O(n!)$: false, the ratio $n+1$ is unbounded.
- $n! = \Theta((n+1)!)$: false, the ratio is not bounded below by a positive constant.
- $n! = o((n+1)!)$: true, as $1/(n+1) \to 0$.
- $(n+1)! = o(n!)$: false.

(b) By Stirling, $n! \sim \sqrt{2\pi n}\,(n/e)^n$, so

$$\frac{(n/3)^{n+e}}{n!} \sim \frac{n^{n+e}}{3^{n+e}\,\sqrt{2\pi n}\,n^n e^{-n}} = \frac{n^e\,e^n}{3^{n+e}\sqrt{2\pi n}} = \frac{n^e}{3^e\sqrt{2\pi n}}\left(\frac{e}{3}\right)^n.$$

Since $e/3 < 1$, the factor $(e/3)^n$ decays exponentially and beats the polynomial growth of $n^e/\sqrt{2\pi n}$, so the ratio tends to 0. That is exactly $\left(\frac n3\right)^{n+e} = o(n!)$.
