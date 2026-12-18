---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q51"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 51
question_label: "51"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Starred exercise in the source."
references:
  - kind: theorem
    label: Theorem 2
    source: /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf
    page: 471
    excerpt: 'THEOREM 2 There are C(n + r − 1, r) = C(n + r − 1, n − 1) r-combinations from a set with n elements when repetition of elements is allowed. Proof: Each r-combination of a set with n elements when repetition is allowed can be represented by a list of n − 1 bars and r stars. The n − 1 bars are used to mark oﬀ n diﬀerent cells, with the ith cell containing a star for each time the ith element of the set occurs in the combination. For instance, a 6-combination of a set with four elements is represented with three bars and six stars.'

---

## Problem

In this exercise we will prove Theorem 2 by setting up a one-to-one correspondence between the set of $r$-combinations with repetition allowed of $S = \{1, 2, 3, \ldots, n\}$ and the set of $r$-combinations of the set $T = \{1, 2, 3, \ldots, n + r - 1\}$.

a) Arrange the elements in an $r$-combination, with repetition allowed, of $S$ into an increasing sequence $x_1 \le x_2 \le \cdots \le x_r$. Show that the sequence formed by adding $k - 1$ to the $k$th term is strictly increasing. Conclude that this sequence is made up of $r$ distinct elements from $T$.

b) Show that the procedure described in (a) defines a one-to-one correspondence between the set of $r$-combinations, with repetition allowed, of $S$ and the $r$-combinations of $T$. [Hint: Show the correspondence can be reversed by associating to the $r$-combination $\{x_1, x_2, \ldots, x_r\}$ of $T$, with $1 \le x_1 < x_2 < \cdots < x_r \le n + r - 1$, the $r$-combination with repetition allowed from $S$, formed by subtracting $k - 1$ from the $k$th element.]

c) Conclude that the number of $r$-combinations with repetition allowed from a set with $n$ elements is $C(n + r - 1, r)$.

## Hint

The shift $y_k = x_k + k - 1$ turns a weak inequality into a strict one. Check both bounds, then count $r$-subsets of $T$.

## Solution

**a)** Let $x_1 \le x_2 \le \cdots \le x_r$ with $x_k \in S$, and set $y_k = x_k + k - 1$. For consecutive terms,

$$y_{k+1} - y_k = (x_{k+1} - x_k) + 1 \ge 1,$$

so $y_1 < y_2 < \cdots < y_r$. Also $y_1 = x_1 \ge 1$ and $y_r = x_r + r - 1 \le n + r - 1$. Hence the $y_k$ are $r$ distinct elements of $T$.

**b)** The map $\Phi(x_1,\ldots,x_r) = (y_1,\ldots,y_r)$ with $y_k = x_k + k - 1$ has an inverse. Given $1 \le y_1 < \cdots < y_r \le n + r - 1$, define $x_k = y_k - (k-1)$. For consecutive terms,

$$x_{k+1} - x_k = (y_{k+1} - y_k) - 1 \ge 0,$$

so $x_1 \le \cdots \le x_r$. Also $x_1 = y_1 \ge 1$ and $x_r = y_r - (r-1) \le n$. Thus every $x_k$ lies in $S$, and $\Phi$ maps onto the $r$-subsets of $T$. The two displayed formulas show $\Phi$ and its inverse undo each other, so $\Phi$ is a bijection.

**c)** $T$ has $n + r - 1$ elements, and an $r$-combination of $T$ is an $r$-element subset, counted by $\binom{n+r-1}{r}$. By the bijection in (b) the same count applies to $r$-combinations with repetition allowed of $S$.
