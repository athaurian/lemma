---
id: "dm1-notes-mcs-mit-c0264-q002"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MIT Mathematics for Computer Science (2018) - Chapter 7: Recursive Data Types"
paper_slug: "mcs-2018-ch7"
question_number: 2
question_label: "7.2"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 266-267 / book pp. 258-259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove by structural induction on the recursive definition (7.1.1) of $A^{*}$ that concatenation is associative:
$$
(r \cdot s) \cdot t = r \cdot (s \cdot t) \tag{7.48}
$$
for all strings $r, s, t \in A^{*}$.

## Hint

Induct on $r$. In the constructor case, write $r = a \cdot r'$ and use the defining clauses of concatenation to move the leading character $a$ outside.

## Solution

Recall the recursive setup. Definition 7.1.1 builds $A^{*}$ from the empty string $\lambda$: $\lambda \in A^{*}$, and if $s \in A^{*}$ and $a \in A$, then $a \cdot s \in A^{*}$. Definition 7.1.3 of concatenation is
$$\lambda \cdot t := t, \qquad (a \cdot s) \cdot t := a \cdot (s \cdot t).$$

Fix $s, t \in A^{*}$ and prove $P(r) :\iff (r \cdot s) \cdot t = r \cdot (s \cdot t)$ by structural induction on $r$.

Base case: $r = \lambda$. Then
$$(\lambda \cdot s) \cdot t = s \cdot t = \lambda \cdot (s \cdot t).$$

Constructor case: $r = a \cdot r'$ with $a \in A$ and $r' \in A^{*}$. Using the definition of concatenation twice in the first step and once in the last,
$$((a \cdot r') \cdot s) \cdot t = (a \cdot (r' \cdot s)) \cdot t = a \cdot ((r' \cdot s) \cdot t).$$
By the induction hypothesis $(r' \cdot s) \cdot t = r' \cdot (s \cdot t)$, so
$$a \cdot ((r' \cdot s) \cdot t) = a \cdot (r' \cdot (s \cdot t)) = (a \cdot r') \cdot (s \cdot t).$$
Hence $P(r)$ holds.

By structural induction, $(r \cdot s) \cdot t = r \cdot (s \cdot t)$ for all $r, s, t \in A^{*}$.
