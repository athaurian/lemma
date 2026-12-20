---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q452"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps114"
question_number: 39
question_label: "11.4 Exercise 39"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 588)"
rubric_files: []
has_diagram: false
---

## Problem

39. Let $a$, $b$, and $a - b$ denote the three edges of a triangle with lengths $a$, $b$, and $c$, respectively. Use Lagrange's Identity together with $2\mathbf{a}\cdot\mathbf{b} = \|\mathbf{a}\|^2 + \|\mathbf{b}\|^2 - \|\mathbf{a} - \mathbf{b}\|^2$ to prove Heron's Formula for the area $A$ of a triangle,

$$A = \sqrt{s(s - a)(s - b)(s - c)}$$

where $s$ is the semiperimeter $(a + b + c)/2$.

## Hint

Start from $4A^2 = \|\mathbf{a}\times\mathbf{b}\|^2 = \|\mathbf{a}\|^2\|\mathbf{b}\|^2 - (\mathbf{a}\cdot\mathbf{b})^2$ and substitute the given relation.

## Solution

By Lagrange's Identity,

$$4A^2 = a^2b^2 - (\mathbf{a}\cdot\mathbf{b})^2.$$

From $2\mathbf{a}\cdot\mathbf{b} = a^2 + b^2 - c^2$, so $\mathbf{a}\cdot\mathbf{b} = (a^2 + b^2 - c^2)/2$. Hence

$$16A^2 = 4a^2b^2 - (a^2 + b^2 - c^2)^2.$$

The right side factors as a difference of squares:

$$\left[2ab - (a^2 + b^2 - c^2)\right]\left[2ab + (a^2 + b^2 - c^2)\right] = \left[c^2 - (a-b)^2\right]\left[(a+b)^2 - c^2\right]$$

$$= (c - a + b)(c + a - b)(a + b - c)(a + b + c).$$

Each factor is twice one of $s-a$, $s-b$, $s-c$, $s$:

$$16A^2 = 2(s-a)\cdot 2(s-b)\cdot 2(s-c)\cdot 2s = 16\,s(s-a)(s-b)(s-c).$$

Therefore $A = \sqrt{s(s-a)(s-b)(s-c)}$.
