---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q43"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 633)"
has_diagram: false
has_illegible: false
---

## Problem

43. Let $R_1$ and $R_2$ be the "congruent modulo 3" and the "congruent modulo 4" relations, respectively, on the set of integers. That is, $R_1 = \{(a, b) \mid a \equiv b \pmod 3\}$ and $R_2 = \{(a, b) \mid a \equiv b \pmod 4\}$. Find

    a) $R_1 \cup R_2$. b) $R_1 \cap R_2$.

    c) $R_1 - R_2$. d) $R_2 - R_1$.

    e) $R_1 \oplus R_2$.

## Hint

Both relations are congruences, and $3$ and $4$ are coprime, so satisfying both congruences means being congruent modulo $12$.

## Solution

a) $R_1 \cup R_2 = \boxed{\{(a, b) \mid a \equiv b \pmod 3 \text{ or } a \equiv b \pmod 4\}}$.

b) $R_1 \cap R_2 = \{(a, b) \mid a \equiv b \pmod 3 \text{ and } a \equiv b \pmod 4\} = \boxed{\{(a, b) \mid a \equiv b \pmod{12}\}}$, since $12 = \operatorname{lcm}(3, 4)$ and the two moduli are coprime.

c) $R_1 - R_2 = \boxed{\{(a, b) \mid a \equiv b \pmod 3 \text{ and } a \not\equiv b \pmod 4\}}$.

d) $R_2 - R_1 = \boxed{\{(a, b) \mid a \equiv b \pmod 4 \text{ and } a \not\equiv b \pmod 3\}}$.

e) $R_1 \oplus R_2 = \boxed{\{(a, b) \mid a \equiv b \pmod{12} \text{ is false, but } a \equiv b \pmod 3 \text{ or } a \equiv b \pmod 4\}}$, that is, exactly one of the two congruences holds.

For example, $1 \equiv 7 \pmod 3$ but $1 \not\equiv 7 \pmod 4$, so $(1, 7) \in R_1 - R_2$.
