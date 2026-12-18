---
id: "dm1-notes-mcs-mit-c0264-q007"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 7
question_label: "7.7"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "strong-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 270 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The string reversal function, $\mathrm{rev}: A^{*} \to A^{*}$ has a simple recursive definition.

Base case: $\mathrm{rev}(\lambda) := \lambda$.

Constructor case: $\mathrm{rev}(as) := \mathrm{rev}(s)a$ for $s \in A^{*}$ and $a \in A$.

A string $s$ is a palindrome when $\mathrm{rev}(s) = s$. The palindromes also have a simple recursive definition as the set RecPal.

Base cases: $\lambda \in \text{RecPal}$ and $a \in \text{RecPal}$ for $a \in A$.

Constructor case: If $s \in \text{RecPal}$, then $asa \in \text{RecPal}$ for $a \in A$.

Verifying that the two definitions agree offers a nice exercise in structural induction and also induction on length of strings. The verification rests on three basic properties of concatenation and reversal proved in separate problems 7.2 and 7.3.

Fact.
$$
(rs = uv \text{ AND } |r| = |u|) \text{ IFF } (r = u \text{ AND } s = v) \tag{7.51}
$$
$$
r \cdot (s \cdot t) = (r \cdot s) \cdot t \tag{7.52}
$$
$$
\mathrm{rev}(st) = \mathrm{rev}(t)\,\mathrm{rev}(s) \tag{7.53}
$$

(a) Prove that $s = \mathrm{rev}(s)$ for all $s \in \text{RecPal}$.

(b) Prove conversely that if $s = \mathrm{rev}(s)$, then $s \in \text{RecPal}$.
Hint: By induction on $n = |s|$.

## Hint

(a) Induct on the definition of RecPal. (b) Induct on the length. A palindrome of length at least two begins and ends with the same character $a$, so it has the shape $a t a$, and $t$ is again a palindrome.

## Solution

(a) Structural induction on $s \in \text{RecPal}$.

Base cases: $\mathrm{rev}(\lambda) = \lambda$. For $a \in A$, $\mathrm{rev}(a) = \mathrm{rev}(\lambda a) = \mathrm{rev}(\lambda)a = \lambda a = a$.

Constructor case: $s = ata$ with $t \in \text{RecPal}$. Using the definition of rev on strings of the form $xc$ (here $ata = (at)a$),
$$\mathrm{rev}(ata) = \mathrm{rev}(at)\,a = a\,\mathrm{rev}(t)\,a.$$
By the induction hypothesis $\mathrm{rev}(t) = t$, so $\mathrm{rev}(ata) = ata$.

(b) Strong induction on $n = |s|$: every string $s$ with $s = \mathrm{rev}(s)$ and $|s| = n$ lies in RecPal.

Base cases $n = 0$ and $n = 1$: $\lambda \in \text{RecPal}$ and $a \in \text{RecPal}$ by the base cases of RecPal.

Inductive step: let $|s| = n + 2 \ge 2$ and $s = \mathrm{rev}(s)$. Write $s = au$ with $a \in A$ and $u \ne \lambda$. Since $s = \mathrm{rev}(s) = \mathrm{rev}(u)a$, the first character of $s$ is $a$ and the last character of $s$ is also $a$. Hence $s = a t a$ for some string $t$ with $|t| = n$. Then
$$a t a = s = \mathrm{rev}(s) = \mathrm{rev}(ata) = a\,\mathrm{rev}(t)\,a,$$
so $\mathrm{rev}(t) = t$. By the induction hypothesis $t \in \text{RecPal}$, and then $ata = s \in \text{RecPal}$ by the constructor case.

By strong induction on length, every palindrome lies in RecPal.
