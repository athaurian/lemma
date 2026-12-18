---
id: "dm1-notes-mcs-mit-c0264-q003"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 3
question_label: "7.3"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF p. 267 / book p. 259)"
rubric_files: []
references:
  - kind: problem
    id: dm1-notes-mcs-mit-c0264-q002
has_diagram: false
has_illegible: false
---

## Problem

The reversal of a string is the string written backwards, for example, $\mathrm{rev}(abcde) = edcba$.

(a) Give a simple recursive definition of $\mathrm{rev}(s)$ based on the recursive definitions 7.1.1 of $s \in A^{*}$ and of the concatenation operation 7.1.3.

(b) Prove that
$$
\mathrm{rev}(s \cdot t) = \mathrm{rev}(t) \cdot \mathrm{rev}(s), \tag{7.49}
$$
for all strings $s, t \in A^{*}$. You may assume that concatenation is associative:
$$(r \cdot s) \cdot t = r \cdot (s \cdot t)$$
for all strings $r, s, t \in A^{*}$ (Problem 7.2).

## Hint

(a) Peel a character off the front and append it at the end of the reversal of the rest. (b) Induct on $s$ and use the associativity of concatenation.

## Solution

(a) Following Definition 7.1.1 (strings are built from $\lambda$ by prefixing characters) and Definition 7.1.3 (concatenation),
$$\boxed{\mathrm{rev}(\lambda) := \lambda, \qquad \mathrm{rev}(a \cdot s) := \mathrm{rev}(s) \cdot a \quad (a \in A,\ s \in A^{*})}.$$

(b) Fix $t \in A^{*}$ and prove $P(s) :\iff \mathrm{rev}(s \cdot t) = \mathrm{rev}(t) \cdot \mathrm{rev}(s)$ by structural induction on $s$.

Base case: $s = \lambda$. Then $\mathrm{rev}(\lambda \cdot t) = \mathrm{rev}(t)$ and $\mathrm{rev}(t) \cdot \mathrm{rev}(\lambda) = \mathrm{rev}(t) \cdot \lambda = \mathrm{rev}(t)$.

Constructor case: $s = a \cdot s'$ with $a \in A$, $s' \in A^{*}$. Then
$$\mathrm{rev}((a \cdot s') \cdot t) = \mathrm{rev}(a \cdot (s' \cdot t)) = \mathrm{rev}(s' \cdot t) \cdot a.$$
By the induction hypothesis $\mathrm{rev}(s' \cdot t) = \mathrm{rev}(t) \cdot \mathrm{rev}(s')$, so
$$\mathrm{rev}(s' \cdot t) \cdot a = (\mathrm{rev}(t) \cdot \mathrm{rev}(s')) \cdot a = \mathrm{rev}(t) \cdot (\mathrm{rev}(s') \cdot a) = \mathrm{rev}(t) \cdot \mathrm{rev}(a \cdot s'),$$
where the middle equality is associativity (Problem 7.2).

By structural induction, (7.49) holds for all $s, t \in A^{*}$.
