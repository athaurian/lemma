---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q01
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 1
question_label: Exercise 1
points: null
language: en
topics:
- relations
difficulty: 1
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 602 / book p. 581)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q01
---

## Problem

List the ordered pairs in the relation $R$ from $A = \{0, 1, 2, 3, 4\}$ to $B = \{0, 1, 2, 3\}$, where $(a, b) \in R$ if and only if

a) $a = b$.
b) $a + b = 4$.
c) $a > b$.
d) $a \mid b$.
e) $\gcd(a, b) = 1$.
f) $\operatorname{lcm}(a, b) = 2$.

## Hint

Test every pair $(a, b)$ with $a \in A$ and $b \in B$ against each condition, and remember the number-theoretic conventions for $\gcd$ and $\operatorname{lcm}$ when one entry is $0$.

## Solution

There are $5 \cdot 4 = 20$ candidate pairs $(a, b)$.

a) $a = b$: $\{(0,0), (1,1), (2,2), (3,3)\}$.

b) $a + b = 4$: $\{(1,3), (2,2), (3,1), (4,0)\}$.

c) $a > b$: $\{(1,0), (2,0), (2,1), (3,0), (3,1), (3,2), (4,0), (4,1), (4,2), (4,3)\}$.

d) $a \mid b$. Following the convention used in Section 9.1 (Example 9) that $0$ does not divide $0$, no pair with $a = 0$ qualifies. For $a \ge 1$ the pairs are $(1,0), (1,1), (1,2), (1,3), (2,0), (2,2), (3,0), (3,3), (4,0)$.

e) $\gcd(a, b) = 1$. Since $\gcd(0, b) = b$, only $(0,1)$ has $a = 0$. The rest: $(1,0), (1,1), (1,2), (1,3), (2,1), (2,3), (3,1), (3,2), (4,1), (4,3)$.

f) $\operatorname{lcm}(a, b) = 2$. Since $\operatorname{lcm}(0, b) = 0$, $a \ne 0$, so the pairs are $(1,2), (2,1), (2,2)$.