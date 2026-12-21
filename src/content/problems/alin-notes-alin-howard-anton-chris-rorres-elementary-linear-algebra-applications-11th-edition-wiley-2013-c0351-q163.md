---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q163"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 53
question_label: "TF"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 377 / book p. 363)"
rubric_files: []
has_diagram: false
---

## Problem

True-False Exercises

TF. In parts (a)–(f) determine whether the statement is true or false, and justify your answer.

(a) If $u$ is orthogonal to every vector of a subspace $W$, then $u = 0$.

(b) If $u$ is a vector in both $W$ and $W^{\perp}$, then $u = 0$.

(c) If $u$ and $v$ are vectors in $W^{\perp}$, then $u + v$ is in $W^{\perp}$.

(d) If $u$ is a vector in $W^{\perp}$ and $k$ is a real number, then $ku$ is in $W^{\perp}$.

(e) If $u$ and $v$ are orthogonal, then $|\langle u, v\rangle| = \|u\|\,\|v\|$.

(f) If $u$ and $v$ are orthogonal, then $\|u + v\| = \|u\| + \|v\|$.

## Hint

Recall that $W^{\perp}$ is the set of vectors orthogonal to every vector of $W$. For a false statement, exhibit a counterexample. For (f), compare with the Theorem of Pythagoras.

## Solution

(a) False. Take $W$ to be the $x$-axis in $R^2$ and $u = (0, 1)$. Then $u$ is orthogonal to every vector of $W$, but $u \neq 0$. The correct conclusion is $u \in W^{\perp}$.

(b) True. A vector $u$ in both $W$ and $W^{\perp}$ is orthogonal to itself, so $\langle u, u\rangle = 0$. The positivity axiom then gives $u = 0$.

(c) True. For every $w \in W$ we have $\langle u + v, w\rangle = \langle u, w\rangle + \langle v, w\rangle = 0$ by additivity of the inner product. Hence $u + v \in W^{\perp}$.

(d) True. For every $w \in W$, $\langle ku, w\rangle = k\langle u, w\rangle = k\cdot 0 = 0$, so $ku \in W^{\perp}$.

(e) False. In $R^2$ take $u = (1, 0)$ and $v = (0, 1)$. Then $\langle u, v\rangle = 0$, so $|\langle u, v\rangle| = 0$, while $\|u\|\,\|v\| = 1$. The correct general statement is the Cauchy-Schwarz inequality $|\langle u, v\rangle| \le \|u\|\,\|v\|$, with equality only when one vector is a multiple of the other.

(f) False. In $R^2$ take $u = (1, 0)$ and $v = (0, 1)$. Then $\|u + v\| = \sqrt{2}$ while $\|u\| + \|v\| = 2$. The correct statement is the Theorem of Pythagoras, $\|u + v\|^2 = \|u\|^2 + \|v\|^2$.
