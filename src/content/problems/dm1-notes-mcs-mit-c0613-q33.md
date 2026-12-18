---
id: "dm1-notes-mcs-mit-c0613-q33"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 33
question_label: "14.33"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0613-q33.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 658)"
has_diagram: false
---

## Problem

Recall that for functions $f, g$ on $\mathbb{N}$, $f = O(g)$ iff

$$
\exists c \in \mathbb{N}\ \exists n_0 \in \mathbb{N}\ \forall n \ge n_0\quad c\cdot g(n) \ge |f(n)|. \tag{14.34}
$$

For each pair of functions below, determine whether $f = O(g)$ and whether $g = O(f)$. In cases where one function is $O(\cdot)$ of the other, indicate the smallest nonnegative integer $c$ and for that smallest $c$, the smallest corresponding nonnegative integer $n_0$ ensuring that condition (14.34) applies.

(a) $f(n) = n^2$, $g(n) = 3^n$.

$f = O(g)$  YES / NO. If YES, $c = $ ___, $n_0 = $ ___.

$g = O(f)$  YES / NO. If YES, $c = $ ___, $n_0 = $ ___.

(b) $f(n) = (3n-7)/(n+4)$, $g(n) = 4$.

$f = O(g)$  YES / NO. If YES, $c = $ ___, $n_0 = $ ___.

$g = O(f)$  YES / NO. If YES, $c = $ ___, $n_0 = $ ___.

(c) $f(n) = 1 + (n\sin(n\pi/2))^2$, $g(n) = 3^n$.

$f = O(g)$  YES / NO. If yes, $c = $ ___ $n_0 = $ ___.

$g = O(f)$  YES / NO. If yes, $c = $ ___ $n_0 = $ ___.

## Hint

Check the limit of $f/g$. When it is finite and nonzero, both directions can apply, and the smallest $c$ is the ceiling of the maximum of $|f|/g$ over the tail. When it is infinite, only one direction applies. Test small values of $n$ to find the exact $n_0$ for the smallest $c$.

## Solution

(a) $f(n)/g(n) = n^2/3^n \to 0$, and $3^n/n^2 \to \infty$.

$f = O(g)$ is YES with $c = \boxed{1}$, $n_0 = \boxed{0}$ (indeed $n^2 \le 3^n$ for all $n \ge 0$).

$g = O(f)$ is NO.

(b) $f(n)/4 \to 3/4$, so both directions apply.

$f = O(g)$ is YES. The supremum of $|f(n)|/4$ over $n \ge 0$ is $7/16$ (attained at $n=0$), so the smallest integer $c$ is $\boxed{1}$, and with $c=1$ the condition $|3n-7| \le 4(n+4)$ holds for every $n \ge 0$, giving $n_0 = \boxed{0}$.

$g = O(f)$ is YES. We need $4 \le c\,f(n)$, that is, $4(n+4) \le c(3n-7)$ for large $n$. With $c=1$ this fails (it would require $4n+16 \le 3n-7$), while $c=2$ works exactly when $4n+16 \le 6n-14$, that is, $n \ge 15$. Thus $c = \boxed{2}$, $n_0 = \boxed{15}$.

(c) $f(n) = 1+(n\sin(n\pi/2))^2$ is 1 for even $n$ and $1+n^2$ for odd $n$.

$f = O(g)$ is YES with $c = \boxed{1}$, $n_0 = \boxed{0}$, since $1+n^2 \le 3^n$ for all $n \ge 0$.

$g = O(f)$ is NO, because along even $n$ we have $g(n)/f(n) = 3^n \to \infty$.

## Rubric Notes

No official rubric exists. The $c, n_0$ values are checked by exhaustive search in the verification script.
