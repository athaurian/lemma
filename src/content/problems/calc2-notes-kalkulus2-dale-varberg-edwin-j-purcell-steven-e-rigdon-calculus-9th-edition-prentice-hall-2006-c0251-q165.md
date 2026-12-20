---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q165"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 59
question_label: "4.5 Exercise 59"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Complete the generalization of the Pythagorean Theorem begun in Problem 59 of Section 0.3 by showing that $A+B = C$ in Figure 12, these being the areas of similar regions built on the two legs and the hypotenuse of a right triangle.

(a) Convince yourself that similarity means
$$g(x) = \frac{a}{c}f\left(\frac{c}{a}x\right)\quad\text{and}\quad h(x) = \frac{b}{c}f\left(\frac{c}{b}x\right).$$

(b) Show that $\int_0^a g(x)\,dx + \int_0^b h(x)\,dx = \int_0^c f(x)\,dx$.

## Hint

Scale the region under $f$ on $[0,c]$ by the factor $a/c$; substitute $u = (c/a)x$.

## Solution

(a) The region on the leg $a$ is the region under $f$ on $[0,c]$ scaled by the factor $a/c$ in both directions. A horizontal coordinate $x$ of the small region corresponds to $(c/a)x$ in the large one, and heights are multiplied by $a/c$, giving $g(x) = \frac{a}{c}f\left(\frac{c}{a}x\right)$. The same argument for the leg $b$ gives $h(x) = \frac{b}{c}f\left(\frac{c}{b}x\right)$.

(b) With $u = \frac{c}{a}x$, $dx = \frac{a}{c}du$:
$$\int_0^a g(x)\,dx = \frac{a}{c}\cdot\frac{a}{c}\int_0^c f(u)\,du = \frac{a^2}{c^2}C,$$
and similarly $\int_0^b h(x)\,dx = \frac{b^2}{c^2}C$. Since $a^2+b^2 = c^2$,
$$A+B = \frac{a^2+b^2}{c^2}C = C. \qquad\blacksquare$$
