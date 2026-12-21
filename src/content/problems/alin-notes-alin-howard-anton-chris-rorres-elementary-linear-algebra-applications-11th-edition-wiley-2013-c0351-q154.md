---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q154"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

44. Prove the following generalization of Theorem 6.2.3: If $v_1, v_2, \dots, v_r$ are pairwise orthogonal vectors in an inner product space $V$, then
$$\|v_1 + v_2 + \cdots + v_r\|^2 = \|v_1\|^2 + \|v_2\|^2 + \cdots + \|v_r\|^2.$$

## Hint

Proceed by induction on $r$, applying the Theorem of Pythagoras to $v_r$ and the sum $v_1 + \cdots + v_{r-1}$.

## Solution

We prove the statement by induction on $r$. For $r = 1$ it is trivial, and for $r = 2$ it is exactly the Theorem of Pythagoras: for orthogonal $v_1, v_2$,
$$\|v_1 + v_2\|^2 = \langle v_1 + v_2, v_1 + v_2\rangle = \|v_1\|^2 + 2\langle v_1, v_2\rangle + \|v_2\|^2 = \|v_1\|^2 + \|v_2\|^2.$$

Assume the statement holds for $r - 1$ pairwise orthogonal vectors, where $r \ge 2$, and let $v_1, \dots, v_r$ be pairwise orthogonal. Put $s = v_1 + \cdots + v_{r-1}$. Then
$$\langle s, v_r\rangle = \sum_{i=1}^{r-1}\langle v_i, v_r\rangle = 0,$$
so $s$ and $v_r$ are orthogonal. Applying the case $r = 2$ and then the induction hypothesis,
$$\|v_1 + \cdots + v_r\|^2 = \|s + v_r\|^2 = \|s\|^2 + \|v_r\|^2 = \|v_1\|^2 + \cdots + \|v_{r-1}\|^2 + \|v_r\|^2.$$
This completes the induction.
